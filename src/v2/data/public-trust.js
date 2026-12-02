// Dated evidence snapshot, not a live health or release feed.
export const reviewedOn = '2 December 2026';
export const receipts = [
 { slug:'authority-engine', name:'Authority Engine', revision:'2fe1cf354a15c95c48acb196470b7c13b7e591c3', pr:159, runs:[['Quality','46900067609'],['Repository profile consistency','46900067641'],['STATUS authority consistency','46900067632']], boundary:'Earlier reviewed candidate passed these workflows; later changes require fresh checks. Hosting was quota restricted.' },
 { slug:'sky-tablet', name:'Genesis V1–V7', revision:'72102966e25483f1101f605aae43e3745bbc46cc', pr:45, runs:[['Engineering validation','46895065492'],['Status consistency','46895065513'],['Site CI','46895065124'],['Browser regression','46895065125']], boundary:'Candidate checks passed; no production release or independent scientific validation established by these runs.' },
 { slug:'orqevia', name:'ORQEVIA', revision:'cbedd2530f0082d05f816531585341fcac0f3766', mergedRevision:'08b57d61699cf0cc00358ddf971599523ee190ea', pr:500, runs:[['Public verifier','46895814308'],['Source integrity','46895814235'],['ORQEVIA v1 CI','46895814115']], boundary:'Transparency documentation merged; authenticated private runtime remains outside public acceptance.' },
 { slug:'AndrewLamSingapore', name:'GitHub profile', revision:'e589a9028782663062a586352aee17e68ff7eb5d', mergedRevision:'bd0652b0f4ec89f4108d8066a0a76205a11c35b8', pr:48, runs:[['Status consistency','46896084162'],['CI','46896084187']], boundary:'Profile source merged. Personal background is self-described; issuer-linked credentials are separately inspectable.' }
];
export const principles = [
 ['Identity and learning','I share my experience and studies as they develop. Completed training is distinct from ongoing coursework, and AI-assisted engineering is not a claim of unaided authorship.','/about#credentials','Inspect credentials'],
 ['Operational evidence','391 anonymised container jobs, seven reporting periods and S$75,720 recorded revenue describe the data coverage, not measured savings or profit. Synthetic demonstrations are separately labelled.','/evidence','Inspect evidence'],
 ['Engineering transparency','Each owning repository explains inputs, processing, outputs, assumptions and limits. Source, CI, actual deployed revision and independently observed outcomes are distinct.','/about#repositories','Inspect the engines'],
 ['Corrections and participation','Constructive feedback is welcome. Cite the affected page, exact source revision, expected and observed behaviour, and reproducible steps using public or synthetic inputs. Do not submit secrets or private records.','/contact?source=authority-engine&intent=collaboration','Discuss feedback']
];
