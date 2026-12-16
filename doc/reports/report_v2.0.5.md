# Release Report: v1.2.15 → HEAD

**Repo:** `esquire.ui.lib/develop2`  
**Top commit:** `9d2a5d7`

---

## Release Notes

### doc/release_notes.txt


**v2.0.5-2612.1423** v2.0.5 -- the 2.0 line of the library: the domain out of the library  
&nbsp;: Refactoring: an object kind names no account; a kind is in a biz family, which the kinds dictionary declares  
&nbsp;: Refactoring: the account picker's styles left the library for the host  
&nbsp;: Config: version 2.0.5, package on branch develop2  
&nbsp;: Doc: README.md, doc\esquire.ui-details.md, doc\permissions.md  

---

## Code Changes

### projects/esquire.ui/changes.txt


**12/14/2026** mir0n  v2.0.5 -- the domain out of the library: the biz family in place of acct  
**api\EsqObjectKind.ts**  
&nbsp;- acct removed; the biz family: FAMILY_ORG, FAMILY_USR, FAMILY_BIZ, declareBizFamily(),  
&nbsp;   getDeclaredBizFamilies(), bizFamily (a declared family set true in the kind's JSON), inFamily()  
**api\EsqObjectKindFactory.ts**  
&nbsp;- init() reads the kinds dictionary { bizFamilies, kinds }: declares the biz families, then loads the kinds  
**explorer\flatTree\components\EsqSelectEntityDialog.scss**  
&nbsp;- esq-select-acct-dialog removed from the host element rules  

---

## Commits

```

-- 2026-12-15 | commit: 9d2a5d7 | mir0n.the.programmer | Update README.md --
M	README.md
 1 file changed, 1 insertion(+), 1 deletion(-)

-- 2026-12-15 | commit: 9c6866d | mir0n.the.programmer | v2.0.5 -- the 2.0 line of the library: the domain out of the library --
M	README.md
M	doc/esquire.ui-details.md
M	doc/permissions.md
M	doc/release_notes.txt
M	package.json
A	pkg/mir0n-pro-esquire.ui-2.0.5.tgz
M	pkg/mir0n-pro-esquire.ui-latest.tgz
M	projects/esquire.ui/api/EsqObjectKind.ts
M	projects/esquire.ui/api/EsqObjectKindFactory.ts
M	projects/esquire.ui/changes.txt
M	projects/esquire.ui/explorer/flatTree/components/EsqSelectEntityDialog.scss
M	projects/esquire.ui/package.json
M	projects/esquire.ui/test/group1/EsqObjectKind.spec.ts
M	projects/esquire.ui/test/group1/EsqObjectKindFactory.spec.ts
 14 files changed, 189 insertions(+), 26 deletions(-)

-- 2026-09-07 | commit: b3ad562 | mir0n.the.programmer | Create report_v1.2.15.md --
A	doc/reports/report_v1.2.15.md
 1 file changed, 75 insertions(+)
```

---

## Files Modified

```
M	README.md
M	doc/esquire.ui-details.md
M	doc/permissions.md
M	doc/release_notes.txt
A	doc/reports/report_v1.2.15.md
M	package.json
A	pkg/mir0n-pro-esquire.ui-2.0.5.tgz
M	pkg/mir0n-pro-esquire.ui-latest.tgz
M	projects/esquire.ui/api/EsqObjectKind.ts
M	projects/esquire.ui/api/EsqObjectKindFactory.ts
M	projects/esquire.ui/changes.txt
M	projects/esquire.ui/explorer/flatTree/components/EsqSelectEntityDialog.scss
M	projects/esquire.ui/package.json
M	projects/esquire.ui/test/group1/EsqObjectKind.spec.ts
M	projects/esquire.ui/test/group1/EsqObjectKindFactory.spec.ts
 15 files changed, 264 insertions(+), 26 deletions(-)
```

---

*From `v1.2.15` till `HEAD`*
