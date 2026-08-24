export const DEFAULTS={maritimePerCbm:450,expressPerKg:25,cargoPerKg:20,phoneDepositPercent:50,whatsapp:'+243000000000'};
export async function settings(){const {db}=await import('./db'); const rows=await db.setting.findMany(); return Object.fromEntries(rows.map(x=>[x.key,Number.isNaN(Number(x.value))?x.value:Number(x.value)]));}
