"""Run only against a fresh, disposable Supabase CLI stack on loopback."""
import json
import pathlib
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

ROOT = pathlib.Path(__file__).resolve().parent
CLI = ["npx", "--yes", "supabase@2.75.0"]

def cli(*args):
    return subprocess.check_output([*CLI, *args], text=True)

def check(condition, name):
    if not condition:
        raise AssertionError(name)
    print("PASS:", name, flush=True)

def local_url(value, port, scheme):
    parsed = urllib.parse.urlparse(value)
    if parsed.scheme != scheme or parsed.hostname not in ("localhost", "127.0.0.1") or parsed.port != port:
        raise RuntimeError("Non-local or unexpected service address; refusing all operations")
    return value

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def main():
    # The caller must initialize a new temp project, not link an existing project.
    if not pathlib.Path("supabase/config.toml").is_file() or pathlib.Path("supabase/.temp/project-ref").exists():
        raise RuntimeError("Expected initialized and unlinked local project")
    status = json.loads(cli("status", "-o", "json"))
    api = local_url(status["API_URL"], 54321, "http").rstrip("/")
    db = local_url(status["DB_URL"], 54322, "postgresql")
    key = status["ANON_KEY"]
    subprocess.run(["psql", db, "-X", "-v", "ON_ERROR_STOP=1", "-f", str(ROOT / "schema.sql")], check=True)
    time.sleep(3)
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    def call(method, path, token=None, data=None):
        headers = {"apikey":key, "Authorization":"Bearer " + (token or key),
                   "Content-Type":"application/json", "Prefer":"return=representation"}
        request = urllib.request.Request(api + path, data=None if data is None else json.dumps(data).encode(),
                                         headers=headers, method=method)
        try:
            with opener.open(request, timeout=20) as response:
                raw = response.read()
                return response.status, json.loads(raw) if raw else None
        except urllib.error.HTTPError as exc:
            return exc.code, None
    def account():
        email = uuid.uuid4().hex + "@example.com"
        password = uuid.uuid4().hex + "Aa1!"
        code, signup = call("POST", "/auth/v1/signup", data={"email":email,"password":password})
        check(code in (200,201) and bool(signup), "synthetic registration")
        code, login = call("POST", "/auth/v1/token?grant_type=password", data={"email":email,"password":password})
        check(code == 200 and bool(login and login.get("access_token")), "password login")
        return login["access_token"], login["user"]["id"]
    a, owner_a = account()
    b, owner_b = account()
    check(owner_a != owner_b, "distinct identities")
    route = "/rest/v1/oq_eval_workspace"
    code, row = call("POST", route, a, {"title":"Inventory","payload":{"synthetic":True}})
    check(code == 201 and len(row) == 1 and row[0]["owner_id"] == owner_a, "owner-scoped creation")
    rid = row[0]["id"]
    target = route + "?id=eq." + rid
    check(call("GET", target, a)[1][0]["title"] == "Inventory", "owner read")
    check(call("GET", target, b) == (200, []), "cross-account read denied")
    check(call("GET", target)[0] in (401,403), "anonymous read denied")
    check(call("POST", route, b, {"title":"Spoof","owner_id":owner_a})[0] in (400,401,403), "owner injection denied")
    check(call("PATCH", target, b, {"title":"Hijack"}) == (200, []), "cross-account update denied")
    check(call("DELETE", target, b) == (200, []), "cross-account delete denied")
    check(call("PATCH", target, a, {"owner_id":owner_b})[0] in (400,401,403), "ownership reassignment denied")
    code, row = call("PATCH", target + "&revision=eq.1", a, {"title":"Updated","revision":2})
    check(code == 200 and row[0]["revision"] == 2, "conditional update")
    check(call("PATCH", target + "&revision=eq.1", a, {"title":"Stale","revision":2}) == (200, []), "stale conditional update rejected")
    check(call("GET", target, a)[1][0]["title"] == "Updated", "persisted owner data unchanged by adversary")
    check(call("DELETE", target, a)[0] == 200, "owner delete")
    check(call("GET", target, a) == (200, []), "owner deletion persisted")
    print("Local synthetic authentication and RLS acceptance complete.")

if __name__ == "__main__":
    main()
