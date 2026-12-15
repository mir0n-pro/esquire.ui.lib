
/**
*  Esquire frameworks (tm)
*
*  Copyright(c) 2001, 2026 mir0n&co www.mir0n.pro
*  mailto:mir0n.the.programmer@gmail.com
*
* History :
* 02/13/2026 mir0n EsqNodeType renamed with EsqObjectKind
* 12/14/2026 mir0n  v2.0.5 -- acct removed; the biz family: FAMILY_ORG, FAMILY_USR, FAMILY_BIZ, declareBizFamily(),
*                   getDeclaredBizFamilies(), bizFamily (a declared family set true in the kind's JSON), inFamily()
*/

export class EsqColumnHeaderDef {
    columnDef?: string;
    header?: string;
    constructor ( jsn?:any) {
        if (jsn ) {
            if (jsn.columnDef) this.columnDef = jsn.columnDef;
            if (jsn.header) this.header = jsn.header;
        }
    }
}

export class EsqObjectKind {
    public static readonly FAMILY_ORG: string = "org";
    public static readonly FAMILY_USR: string = "usr";
    public static readonly FAMILY_BIZ: string = "biz";

    //xxx: the kinds dictionary writes each declared biz family as a true/false field of every kind, beside other
    // true/false fields: only a declared name is read as a family, so the factory declares the dictionary's
    // bizFamilies before it reads the kinds
    private static bizFamilies: string[] = [];

    id: number = -1;
    name: string ="unknown";
    title: string = "";
    plural: string = "";
    desc: string = "";
    org: boolean = false;
    usr: boolean = false;
    bizFamily: string | null = null;
    icon: string = "";
    detailed: boolean = false;
    childrenDetailed: boolean = false;
    treeFlags: string = "";
    listHeaders: EsqColumnHeaderDef[] = [];
    childKinds: number[] = [];
    commands: string[] = [];


 constructor ( jsn?:any)  {
    if (jsn ) {
        this.id = jsn.id;
        if (jsn.name) this.name = jsn.name;
        if (jsn.title) this.title = jsn.title;
        if (jsn.plural) this.plural = jsn.plural;
        if (jsn.desc) this.desc = jsn.desc;
        if (jsn.org) this.org = jsn.org;
        if (jsn.usr) this.usr = jsn.usr;
        for (const family of EsqObjectKind.bizFamilies) {
            if (jsn[family] === true) {
                this.bizFamily = family;
            }
        }
        if (jsn.icon) this.icon = jsn.icon;
        if (jsn.detailed) this.detailed = jsn.detailed;
        if (jsn.childrenDetailed) this.childrenDetailed = jsn.childrenDetailed;
        if (jsn.treeFlags) this.treeFlags = jsn.treeFlags;
        if (jsn.listHeaders) this.listHeaders = jsn.listHeaders.map((h: any) => new EsqColumnHeaderDef(h));
        if (jsn.childKinds) this.childKinds = jsn.childKinds;
        if (jsn.commands) this.commands = jsn.commands;
    }
 }

 public static declareBizFamily(name: string): void {
    if (name == EsqObjectKind.FAMILY_ORG || name == EsqObjectKind.FAMILY_USR || name == EsqObjectKind.FAMILY_BIZ) {
        throw new Error("<" + name + "> is the framework's own name, not a biz family");
    }
    if (!EsqObjectKind.bizFamilies.includes(name)) {
        EsqObjectKind.bizFamilies.push(name);
    }
 }

 public static getDeclaredBizFamilies(): readonly string[] {
    return EsqObjectKind.bizFamilies;
 }

 public inFamily(name: string): boolean {
    let ret: boolean = false;
    if (name == EsqObjectKind.FAMILY_ORG) {
        ret = this.org;
    } else if (name == EsqObjectKind.FAMILY_USR) {
        ret = this.usr;
    } else if (name == EsqObjectKind.FAMILY_BIZ) {
        ret = this.bizFamily != null;
    } else {
        ret = name == this.bizFamily;
    }
    return ret;
 }

 public isCommandAllowed(cmd:string): boolean {
    if (!this.commands || this.commands.length == 0) {
        return false;
    }
    return this.commands.includes(cmd);
 }

 public isNewAllowed(): boolean {
    return this.childKinds.length > 0;
 }

}