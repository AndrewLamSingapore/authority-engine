#!/usr/bin/env python3
"""Render a local, reproducible, iPhone-compatible portfolio trailer.

All inputs are committed in this repository (no model calls, no external
fetches). The film is encoded as a single clean H.264/AAC stream with a
fast-start moov atom, monotonic timestamps and clearly visible Ken Burns
motion so it never reads as a static photograph.
"""
from pathlib import Path
import subprocess, tempfile, json, hashlib, sys, shutil

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/cinematic-assets/authority-film-v2.mp4'
CAP = ROOT / 'public/cinematic-assets/authority-film-v2.vtt'
W, H, FPS = 1280, 720, 30

# CI renders on Ubuntu (DejaVu). Local Windows rendering falls back to Arial.
FONT = Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
REG = Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
if not FONT.is_file():
    FONT = Path('C:/Windows/Fonts/arialbd.ttf')
if not REG.is_file():
    REG = Path('C:/Windows/Fonts/arial.ttf')

# (asset, title, line, classification, seconds)
scenes = [
    ('public/maxwell-container-operations-collage.webp', '20+ YEARS IN OPERATIONS', 'Experience is the starting point.', 'Operating work and learning', 5),
    ('public/cinematic-assets/sources/aquascape.webp', 'VELYQUA', 'What can living water teach us?', 'Concept illustration', 5),
    ('public/cinematic-assets/orqevia.png', 'ORQEVIA', 'Intelligence needs accountability.', 'Official symbol / public concept', 4),
    ('public/cinematic-assets/portal.webp', 'THE PORTAL', 'Curiosity becomes a question.', 'Research concept illustration', 5),
    ('public/cinematic-assets/ashen.webp', 'LIVING WORLDS', 'Imagine a world shaped by choices.', 'Narrative concept illustration', 5),
    ('public/cinematic-assets/sources/ishtar-gate.mp4', 'PROJECT GENESIS', 'Explore the past. Question the future.', 'Interpretive cinematic artwork', 5),
    ('public/cinematic-assets/sky.webp', 'FROM EXPERIENCE TO POSSIBILITY', 'Andrew Lam  /  Singapore & China', 'Explore the work and the evidence', 5),
]

def run(*args, cwd=None):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *map(str, args)], check=True, cwd=cwd)

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def ts(t):
    return f'00:{t//60:02d}:{t%60:02d}.000'

with tempfile.TemporaryDirectory() as directory:
    tmp = Path(directory)
    # Copy fonts into the scratch dir and use relative paths: ffmpeg's filter
    # parser treats ':' as an option separator, which breaks Windows drive
    # letters in -vf option values.
    shutil.copy(FONT, tmp / 'b.ttf')
    shutil.copy(REG, tmp / 'r.ttf')
    parts = []
    cues = ['WEBVTT', '']
    time = 0
    for i, (asset, title, line, classification, seconds) in enumerate(scenes):
        source = (ROOT / asset).resolve()
        if not source.is_file():
            raise FileNotFoundError(source)
        target = tmp / f'{i:02d}.mp4'
        frames = seconds * FPS
        if source.suffix == '.mp4':
            args = ['-stream_loop', '-1', '-i', source]
            visual = f'scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0x090d12,fps={FPS}'
        else:
            # Raster stills: fit in proportion (no crop/stretch) with a gentle,
            # clearly visible centered zoom for motion.
            args = ['-loop', '1', '-framerate', str(FPS), '-i', source]
            visual = (
                f'scale={W}:{H}:force_original_aspect_ratio=decrease,'
                f'pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0x090d12,'
                f'zoompan=z=\'min(1.0+0.0012*on,1.16)\':'
                f'x=\'iw/2-(iw/zoom)/2\':y=\'ih/2-(ih/zoom)/2\':'
                f'd={frames}:s={W}x{H}:fps={FPS}'
            )
        filters = [
            visual, 'setsar=1', 'format=yuv420p',
            'drawbox=x=0:y=420:w=iw:h=300:color=0x090d12@0.87:t=fill',
            'drawbox=x=58:y=457:w=85:h=4:color=0xe2bd81:t=fill',
            f"drawtext=fontfile=b.ttf:text='{title}':fontsize=44:fontcolor=0xf7f2e8:x=58:y=480",
            f"drawtext=fontfile=r.ttf:text='{line}':fontsize=33:fontcolor=0xf7f2e8:x=58:y=546",
            f"drawtext=fontfile=r.ttf:text='{classification}':fontsize=22:fontcolor=0xe2bd81:x=58:y=634",
            'fade=t=in:st=0:d=0.35', f'fade=t=out:st={seconds-0.35}:d=0.35',
        ]
        run(*args, '-filter_threads', '1', '-vf', ','.join(filters), '-t', seconds,
            '-an', '-c:v', 'libx264', '-threads', '2', '-preset', 'fast', '-crf', '22',
            '-pix_fmt', 'yuv420p', '-g', str(FPS*2), '-keyint_min', str(FPS*2),
            '-sc_threshold', '0', target, cwd=tmp)
        parts.append(target)
        cues.extend([f'{ts(time)} --> {ts(time+seconds)}', f'{title} — {line} ({classification})', ''])
        time += seconds

    listing = tmp / 'parts.txt'
    listing.write_text(''.join(f"file '{x.as_posix()}'\n" for x in parts))
    # Single re-encoded pass: one clean H.264 Main@3.1 stream, no copy seams.
    run('-f', 'concat', '-safe', '0', '-i', listing,
        '-stream_loop', '-1', '-i', ROOT/'public/authority-theme-v1.mp3',
        '-map', '0:v:0', '-map', '1:a:0',
        '-c:v', 'libx264', '-profile:v', 'main', '-level', '3.1',
        '-preset', 'medium', '-crf', '27', '-pix_fmt', 'yuv420p',
        '-g', str(FPS*2), '-keyint_min', str(FPS*2), '-sc_threshold', '0',
        '-c:a', 'aac', '-profile:a', 'aac_low', '-b:a', '96k', '-ar', '44100',
        '-af', f'volume=0.65,afade=t=in:st=0:d=1.0,afade=t=out:st={time-2}:d=2',
        '-t', time, '-movflags', '+faststart', OUT)
    CAP.write_text('\n'.join(cues), encoding='utf-8')

    # --- Verification (fail the render on any regression) ---
    probe = json.loads(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(OUT)]))
    streams = {s['codec_type']: s for s in probe['streams']}
    assert abs(float(probe['format']['duration']) - time) < 0.25, 'duration mismatch'
    v = streams['video']
    assert v['codec_name'] == 'h264' and v['profile'] in ('Main', 'Baseline', 'High'), 'video codec/profile'
    assert v['pix_fmt'] == 'yuv420p' and v['width'] == W and v['height'] == H, 'video geometry'
    assert int(v['level']) <= 31, 'H.264 level too high for iOS'
    assert streams['audio']['codec_name'] == 'aac', 'audio codec'
    assert OUT.stat().st_size < 6 * 1024 * 1024, 'unexpected large file'

    data = OUT.read_bytes()
    moov = data.find(b'moov'); mdat = data.find(b'mdat')
    assert 0 < moov < mdat, 'moov atom is not at the front (fast start)'

    fa = tmp / 'ma.raw'; fb = tmp / 'mb.raw'
    run('-ss', '1.0', '-i', OUT, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', fa)
    run('-ss', '3.0', '-i', OUT, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', fb)
    mad = sum(abs(x-y) for x, y in zip(fa.read_bytes(), fb.read_bytes())) / fa.stat().st_size
    assert mad > 2.0, f'motion too subtle: mean abs diff {mad:.2f}'

    print(f'PASS {time}s H.264/{v["profile"]}@3.1 AAC-LC trailer, '
          f'{OUT.stat().st_size} bytes, motion MAD {mad:.1f}, SHA256 {digest(OUT)}')
