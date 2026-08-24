import {PrismaClient} from '@prisma/client'; const db=new PrismaClient();
async function main(){
 const vals={maritimePerCbm:'450',expressPerKg:'25',cargoPerKg:'20',phoneDepositPercent:'50',whatsapp:'+243000000000'};
 for(const [key,value] of Object.entries(vals)) await db.setting.upsert({where:{key},update:{value},create:{key,value}});
 const products=[
 {name:'iPhone 15 Pro Max Wi‑Fi',slug:'iphone-15-pro-max-wifi',type:'LOCAL',category:'Smartphones',description:'Smartphone premium, idéal pour création de contenu.',price:265,stock:3,weightKg:0.5,serviceFee:0,image:'/phone.svg'},
 {name:'Écouteurs sans fil',slug:'ecouteurs-sans-fil',type:'LOCAL',category:'Accessoires',description:'Écouteurs sans fil pour usage quotidien.',price:25000,stock:20,weightKg:0.1,serviceFee:1000,image:'/earbuds.svg'},
 {name:'iPhone 15 Pro Max Wi‑Fi — Import',slug:'import-iphone-15-pro-max',type:'IMPORT',category:'Smartphones',description:'Commande internationale sur demande.',price:265,stock:0,weightKg:0.5,serviceFee:0,image:'/phone.svg'},
 {name:'Produit tendance à importer',slug:'produit-tendance-import',type:'IMPORT',category:'Divers',description:'Importation sur commande selon les options choisies.',price:50,stock:0,weightKg:1,cbm:0.01,serviceFee:0,image:'/box.svg'}];
 for(const p of products) await db.product.upsert({where:{slug:p.slug},update:p,create:p});
}
main().finally(()=>db.$disconnect());
