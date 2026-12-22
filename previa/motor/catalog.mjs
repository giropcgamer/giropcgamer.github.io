// Classes ordinais próprias e provisórias: não são scores nem equivalências medidas.
// CPU: 0 legado básico, 1 legado, 2 entrada antiga, 3 intermediário antigo,
// 4 intermediário moderno, 5 forte, 6 alto, 7 topo. GPU: 0 básico ... 8 topo.
// Classificação editorial para homologação; modelos móveis não herdados de desktop.
export const version = "0.2.0-homologacao";
const cpu=(id,name,tier,socket,ddr)=>({id,name,tier,socket,ddr});
export const cpus=[
cpu("i3-540","Core i3-540",0,"LGA1156",3),cpu("i3-3225","Core i3-3225",1,"LGA1155",3),
cpu("i3-4130","Core i3-4130",1,"LGA1150",3),cpu("i3-4150","Core i3-4150",1,"LGA1150",3),
cpu("i5-3470","Core i5-3470",1,"LGA1155",3),cpu("i7-3770","Core i7-3770",2,"LGA1155",3),
cpu("i7-4770","Core i7-4770",2,"LGA1150",3),cpu("i7-4790","Core i7-4790",2,"LGA1150",3),
cpu("i7-6700","Core i7-6700",2,"LGA1151-v1",4),cpu("i7-8700","Core i7-8700",3,"LGA1151-v2",4),
cpu("i5-9400f","Core i5-9400F",3,"LGA1151-v2",4),cpu("i5-9600k","Core i5-9600K",3,"LGA1151-v2",4),
cpu("i7-9700","Core i7-9700",3,"LGA1151-v2",4),cpu("i5-10400f","Core i5-10400F",3,"LGA1200",4),
cpu("i5-10600k","Core i5-10600K",3,"LGA1200",4),cpu("i7-10700f","Core i7-10700F",4,"LGA1200",4),
cpu("i5-12400f","Core i5-12400F",4,"LGA1700",null),cpu("i7-12700","Core i7-12700",5,"LGA1700",null),
cpu("i9-12900","Core i9-12900",6,"LGA1700",null),
cpu("athlon-200ge","Athlon 200GE",1,"AM4",4),cpu("r3-1200","Ryzen 3 1200",1,"AM4",4),
cpu("r5-1600","Ryzen 5 1600",2,"AM4",4),cpu("r5-2600x","Ryzen 5 2600X",3,"AM4",4),
cpu("r5-3600","Ryzen 5 3600",3,"AM4",4),cpu("r5-3600x","Ryzen 5 3600X",3,"AM4",4),
cpu("r7-3700x","Ryzen 7 3700X",3,"AM4",4),cpu("r5-5500","Ryzen 5 5500",3,"AM4",4),
cpu("r5-5600g","Ryzen 5 5600G",4,"AM4",4),cpu("r5-5600","Ryzen 5 5600",4,"AM4",4),
cpu("r7-5700x","Ryzen 7 5700X",4,"AM4",4),cpu("r7-5700x3d","Ryzen 7 5700X3D",5,"AM4",4),
cpu("r5-7600","Ryzen 5 7600",5,"AM5",5),cpu("r5-9600x","Ryzen 5 9600X",5,"AM5",5),
cpu("r9-7900x","Ryzen 9 7900X",6,"AM5",5),cpu("r7-7800x3d","Ryzen 7 7800X3D",6,"AM5",5),cpu("r7-9800x3d","Ryzen 7 9800X3D",7,"AM5",5)
];
const gpu=(id,name,tier,vram,rt=0,igpu=false,cpuId=null)=>({id,name,tier,vram,rt,igpu,cpuId});
export const gpus=[
gpu("hd4000","Intel HD 4000",0,null,0,true),gpu("gt730","GeForce GT 730 (DDR3)",1,2),
gpu("gt1030","GeForce GT 1030 (GDDR5)",1,2),gpu("vega7","Radeon Vega 7 (Ryzen 5 5600G)",2,null,0,true,"r5-5600g"),
gpu("gtx960","GeForce GTX 960 2 GB",2,2),gpu("gtx1050ti","GeForce GTX 1050 Ti",2,4),
gpu("gtx1060-6","GeForce GTX 1060 6 GB",3,6),gpu("rx580-8","Radeon RX 580 8 GB",3,8),
gpu("gtx1630","GeForce GTX 1630",2,4),gpu("rx6400","Radeon RX 6400",2,4),
gpu("arc-a380","Intel Arc A380",3,6,1),gpu("gtx1660s","GeForce GTX 1660 SUPER",3,6),
gpu("gtx1070ti","GeForce GTX 1070 Ti",3,8),gpu("rx5700","Radeon RX 5700",4,8),
gpu("rx5700xt","Radeon RX 5700 XT",4,8),gpu("rtx2060","GeForce RTX 2060 6 GB",4,6,1),
gpu("rtx2060s","GeForce RTX 2060 SUPER",4,8,1),gpu("rtx3060-8","GeForce RTX 3060 8 GB",4,8,2),
gpu("rtx3060-12","GeForce RTX 3060 12 GB",4,12,2),gpu("rx6600","Radeon RX 6600",4,8,1),
gpu("rx6600xt","Radeon RX 6600 XT",4,8,1),gpu("rx7600","Radeon RX 7600",4,8,2),
gpu("arc-a770-16","Intel Arc A770 16 GB",4,16,2),gpu("rtx4060","GeForce RTX 4060",4,8,2),
gpu("rtx2080","GeForce RTX 2080",5,8,2),gpu("rtx3070","GeForce RTX 3070",5,8,3),
gpu("rx6700xt","Radeon RX 6700 XT",5,12,2),gpu("rx6800xt","Radeon RX 6800 XT",6,16,2),
gpu("rtx3080-12","GeForce RTX 3080 12 GB",6,12,4),gpu("rtx3080ti","GeForce RTX 3080 Ti",6,12,4),
gpu("rtx4070","GeForce RTX 4070",6,12,4),gpu("rx7800xt","Radeon RX 7800 XT",6,16,3),
gpu("rx7900xtx","Radeon RX 7900 XTX",7,24,4),gpu("rtx4080","GeForce RTX 4080",7,16,5),
gpu("rtx5090","GeForce RTX 5090",8,32,6)
];
// Official references are distinct from heuristic thresholds. Profiles are internal hypotheses.
const src={
valorant:"https://playvalorant.com/pt-br/specs/",
fortnite:"https://www.epicgames.com/help/c-34254770/c-0/a16548002?lang=pt-BR",
gta:"https://support.rockstargames.com/articles/lMQXeP2Z1mN3g9oZiBZFR/grand-theft-auto-v-pc-system-requirements",
cyberpunk:"https://support.cdprojektred.com/en/cyberpunk/pc/sp-technical/issue/1556/cyberpunk-2077-system-requirements",
starfield:"https://store.steampowered.com/app/1716740/Starfield/Starfield?l=brazilian"};
// Base = 1080p, preset baixo, 60 FPS (estimate, except when explicitly stated).
// min = approximate hardware floor based on official reference, not a compatibility certification.
// high/ultra shifts are ordinal judgment, not FPS multipliers.
export const games=[
{id:"valorant",name:"VALORANT",source:src.valorant,official:"Riot publica classes de 30/60/144+ FPS; 4 GB RAM, referência de 1 GB VRAM. Resolução/preset não indicados na tabela.",min:{cpu:1,gpu:0,ram:4,vram:1},base:{cpu:1,gpu:1,ram:8,vram:1},highGpu:1,ultraGpu:1,highCpu:0,fastCpu:2,fastGpu:1,igpu:true,dual:true,requiredStorage:0,rt:false,focus:"cpu"},
{id:"fortnite",name:"Fortnite",source:src.fortnite,official:"Epic: mínimo 8 GB RAM; recomendado 16 GB e SSD NVMe; preset Épico possui requisitos distintos. Sem FPS explícito.",min:{cpu:1,gpu:0,ram:8,vram:0},base:{cpu:3,gpu:2,ram:16,vram:2},highGpu:2,ultraGpu:3,highCpu:1,fastCpu:1,fastGpu:1,igpu:true,dual:true,requiredStorage:0,rt:false,focus:"gpu"},
{id:"gta-enhanced",name:"GTA V Enhanced",source:src.gta,official:"Rockstar: mínimo i7-4770/GTX 1630/8 GB e SSD; recomendado i5-9600K ou Ryzen 5 3600, RTX 3060 ou RX 6600 XT, 16 GB dual-channel. Sem FPS explícito.",min:{cpu:2,gpu:2,ram:8,vram:4},base:{cpu:3,gpu:3,ram:16,vram:4},highGpu:1,ultraGpu:2,highCpu:0,fastCpu:1,fastGpu:1,igpu:false,dual:true,requiredStorage:1,rt:false,focus:"cpu"},
{id:"gta-legacy",name:"GTA V Legacy",source:src.gta,official:"Rockstar separa Legacy de Enhanced; Legacy tem requisitos bem inferiores e não exige o mesmo SSD. Sem FPS explícito.",min:{cpu:0,gpu:0,ram:4,vram:1},base:{cpu:2,gpu:2,ram:8,vram:2},highGpu:1,ultraGpu:2,highCpu:0,fastCpu:1,fastGpu:1,igpu:true,dual:false,requiredStorage:0,rt:false,focus:"cpu"},
{id:"cyberpunk",name:"Cyberpunk 2077 (2.0+)",source:src.cyberpunk,official:"CDPR: 1080p/baixo/30 FPS: i7-6700/R5 1600, GTX 1060 6 GB/RX 580 8 GB, RAM 12 GB, SSD. 1080p/alto/60 FPS: i7-12700/R7 7800X3D, RTX 2060 SUPER/RX 5700 XT, 8 GB VRAM/16 GB RAM. 4K Ultra e RT têm referências distintas.",min:{cpu:2,gpu:3,ram:12,vram:6},base:{cpu:4,gpu:4,ram:16,vram:6},highGpu:0,ultraGpu:1,highCpu:1,fastCpu:1,fastGpu:1,igpu:false,dual:false,requiredStorage:1,rt:true,focus:"gpu"},
{id:"starfield",name:"Starfield",source:src.starfield,official:"Bethesda: mínimo R5 2600X/i7-6800K, RX 5700/GTX 1070 Ti, 16 GB RAM, SSD; recomendado R5 3600X/i5-10600K, RX 6800 XT/RTX 2080. Sem FPS explícito.",min:{cpu:3,gpu:3,ram:16,vram:8},base:{cpu:4,gpu:5,ram:16,vram:8},highGpu:1,ultraGpu:2,highCpu:0,fastCpu:1,fastGpu:1,igpu:false,dual:false,requiredStorage:1,rt:false,focus:"gpu"}
];
export const storage=[{id:"hdd",name:"HD",tier:0},{id:"sata",name:"SSD SATA",tier:1},{id:"nvme",name:"SSD NVMe",tier:2}];
export const presets=["baixo","medio","alto","ultra","performance"];
export const fpsOptions=[30,60,120,144];
export const resolutions=[720,1080,1440,2160];
// ---- acréscimos (proposta para homologação; as linhas acima são as originais da v0.1) ----
fpsOptions.push(240);
storage.push({id:"ssd",name:"SSD (tipo não informado)",tier:1});
cpus.push(cpu("athlon-3000g","Athlon 3000G",1,"AM4",4));
cpus.push(cpu("core-i3-2120","Core i3-2120",0,"LGA1155",3));
cpus.push(cpu("core-i3-3220","Core i3-3220",1,"LGA1155",3));
cpus.push(cpu("core-i3-4160","Core i3-4160",1,"LGA1150",3));
cpus.push(cpu("core-i3-4170","Core i3-4170",1,"LGA1150",3));
cpus.push(cpu("core-i3-6100","Core i3-6100",1,"LGA1151-v1",4));
cpus.push(cpu("core-i3-6300","Core i3-6300",1,"LGA1151-v1",4));
cpus.push(cpu("core-i3-7100","Core i3-7100",1,"LGA1151-v1",4));
cpus.push(cpu("core-i3-8100","Core i3-8100",2,"LGA1151-v2",4));
cpus.push(cpu("core-i3-8300","Core i3-8300",2,"LGA1151-v2",4));
cpus.push(cpu("core-i3-8350k","Core i3-8350K",2,"LGA1151-v2",4));
cpus.push(cpu("core-i3-9100","Core i3-9100",2,"LGA1151-v2",4));
cpus.push(cpu("core-i3-9100f","Core i3-9100F",2,"LGA1151-v2",4));
cpus.push(cpu("core-i3-10100","Core i3-10100",2,"LGA1200",4));
cpus.push(cpu("core-i3-10100f","Core i3-10100F",2,"LGA1200",4));
cpus.push(cpu("core-i3-10105","Core i3-10105",2,"LGA1200",4));
cpus.push(cpu("core-i3-10105f","Core i3-10105F",2,"LGA1200",4));
cpus.push(cpu("core-i3-10300","Core i3-10300",2,"LGA1200",4));
cpus.push(cpu("core-i3-12100","Core i3-12100",3,"LGA1700",null));
cpus.push(cpu("core-i3-12100f","Core i3-12100F",3,"LGA1700",null));
cpus.push(cpu("core-i3-12300","Core i3-12300",3,"LGA1700",null));
cpus.push(cpu("core-i3-13100","Core i3-13100",3,"LGA1700",null));
cpus.push(cpu("core-i3-13100f","Core i3-13100F",3,"LGA1700",null));
cpus.push(cpu("core-i3-14100","Core i3-14100",3,"LGA1700",null));
cpus.push(cpu("core-i3-14100f","Core i3-14100F",3,"LGA1700",null));
cpus.push(cpu("core-i5-2400","Core i5-2400",1,"LGA1155",3));
cpus.push(cpu("core-i5-2500k","Core i5-2500K",1,"LGA1155",3));
cpus.push(cpu("core-i5-3550","Core i5-3550",1,"LGA1155",3));
cpus.push(cpu("core-i5-3570","Core i5-3570",1,"LGA1155",3));
cpus.push(cpu("core-i5-4430","Core i5-4430",1,"LGA1150",3));
cpus.push(cpu("core-i5-4440","Core i5-4440",1,"LGA1150",3));
cpus.push(cpu("core-i5-4460","Core i5-4460",1,"LGA1150",3));
cpus.push(cpu("core-i5-4570","Core i5-4570",1,"LGA1150",3));
cpus.push(cpu("core-i5-4590","Core i5-4590",1,"LGA1150",3));
cpus.push(cpu("core-i5-4670","Core i5-4670",1,"LGA1150",3));
cpus.push(cpu("core-i5-4670k","Core i5-4670K",1,"LGA1150",3));
cpus.push(cpu("core-i5-4690","Core i5-4690",1,"LGA1150",3));
cpus.push(cpu("core-i5-4690k","Core i5-4690K",1,"LGA1150",3));
cpus.push(cpu("core-i5-6400","Core i5-6400",1,"LGA1151-v1",4));
cpus.push(cpu("core-i5-6500","Core i5-6500",1,"LGA1151-v1",4));
cpus.push(cpu("core-i5-6600","Core i5-6600",1,"LGA1151-v1",4));
cpus.push(cpu("core-i5-6600k","Core i5-6600K",2,"LGA1151-v1",4));
cpus.push(cpu("core-i5-7400","Core i5-7400",1,"LGA1151-v1",4));
cpus.push(cpu("core-i5-7500","Core i5-7500",1,"LGA1151-v1",4));
cpus.push(cpu("core-i5-7600","Core i5-7600",1,"LGA1151-v1",4));
cpus.push(cpu("core-i5-7600k","Core i5-7600K",2,"LGA1151-v1",4));
cpus.push(cpu("core-i5-8400","Core i5-8400",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-8500","Core i5-8500",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-8600","Core i5-8600",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-8600k","Core i5-8600K",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-9400","Core i5-9400",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-9500","Core i5-9500",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-9500f","Core i5-9500F",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-9600","Core i5-9600",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-9600kf","Core i5-9600KF",3,"LGA1151-v2",4));
cpus.push(cpu("core-i5-10400","Core i5-10400",3,"LGA1200",4));
cpus.push(cpu("core-i5-10500","Core i5-10500",3,"LGA1200",4));
cpus.push(cpu("core-i5-10600","Core i5-10600",3,"LGA1200",4));
cpus.push(cpu("core-i5-10600kf","Core i5-10600KF",3,"LGA1200",4));
cpus.push(cpu("core-i5-11400","Core i5-11400",3,"LGA1200",4));
cpus.push(cpu("core-i5-11400f","Core i5-11400F",3,"LGA1200",4));
cpus.push(cpu("core-i5-11500","Core i5-11500",3,"LGA1200",4));
cpus.push(cpu("core-i5-11600","Core i5-11600",3,"LGA1200",4));
cpus.push(cpu("core-i5-11600k","Core i5-11600K",3,"LGA1200",4));
cpus.push(cpu("core-i5-11600kf","Core i5-11600KF",3,"LGA1200",4));
cpus.push(cpu("core-i5-12400","Core i5-12400",4,"LGA1700",null));
cpus.push(cpu("core-i5-12500","Core i5-12500",4,"LGA1700",null));
cpus.push(cpu("core-i5-12600","Core i5-12600",4,"LGA1700",null));
cpus.push(cpu("core-i5-12600k","Core i5-12600K",4,"LGA1700",null));
cpus.push(cpu("core-i5-12600kf","Core i5-12600KF",4,"LGA1700",null));
cpus.push(cpu("core-i5-13400","Core i5-13400",4,"LGA1700",null));
cpus.push(cpu("core-i5-13400f","Core i5-13400F",4,"LGA1700",null));
cpus.push(cpu("core-i5-13500","Core i5-13500",4,"LGA1700",null));
cpus.push(cpu("core-i5-13600","Core i5-13600",4,"LGA1700",null));
cpus.push(cpu("core-i5-13600k","Core i5-13600K",5,"LGA1700",null));
cpus.push(cpu("core-i5-13600kf","Core i5-13600KF",5,"LGA1700",null));
cpus.push(cpu("core-i5-14400","Core i5-14400",4,"LGA1700",null));
cpus.push(cpu("core-i5-14400f","Core i5-14400F",4,"LGA1700",null));
cpus.push(cpu("core-i5-14500","Core i5-14500",4,"LGA1700",null));
cpus.push(cpu("core-i5-14600","Core i5-14600",4,"LGA1700",null));
cpus.push(cpu("core-i5-14600k","Core i5-14600K",5,"LGA1700",null));
cpus.push(cpu("core-i5-14600kf","Core i5-14600KF",5,"LGA1700",null));
cpus.push(cpu("core-i7-2600","Core i7-2600",1,"LGA1155",3));
cpus.push(cpu("core-i7-4770k","Core i7-4770K",2,"LGA1150",3));
cpus.push(cpu("core-i7-4790k","Core i7-4790K",2,"LGA1150",3));
cpus.push(cpu("core-i7-6700k","Core i7-6700K",2,"LGA1151-v1",4));
cpus.push(cpu("core-i7-7700","Core i7-7700",2,"LGA1151-v1",4));
cpus.push(cpu("core-i7-7700k","Core i7-7700K",2,"LGA1151-v1",4));
cpus.push(cpu("core-i7-8700k","Core i7-8700K",3,"LGA1151-v2",4));
cpus.push(cpu("core-i7-9700f","Core i7-9700F",3,"LGA1151-v2",4));
cpus.push(cpu("core-i7-9700k","Core i7-9700K",3,"LGA1151-v2",4));
cpus.push(cpu("core-i7-9700kf","Core i7-9700KF",3,"LGA1151-v2",4));
cpus.push(cpu("core-i7-10700","Core i7-10700",4,"LGA1200",4));
cpus.push(cpu("core-i7-10700k","Core i7-10700K",4,"LGA1200",4));
cpus.push(cpu("core-i7-10700kf","Core i7-10700KF",4,"LGA1200",4));
cpus.push(cpu("core-i7-11700","Core i7-11700",4,"LGA1200",4));
cpus.push(cpu("core-i7-11700f","Core i7-11700F",4,"LGA1200",4));
cpus.push(cpu("core-i7-11700k","Core i7-11700K",4,"LGA1200",4));
cpus.push(cpu("core-i7-11700kf","Core i7-11700KF",4,"LGA1200",4));
cpus.push(cpu("core-i7-12700f","Core i7-12700F",5,"LGA1700",null));
cpus.push(cpu("core-i7-12700k","Core i7-12700K",5,"LGA1700",null));
cpus.push(cpu("core-i7-12700kf","Core i7-12700KF",5,"LGA1700",null));
cpus.push(cpu("core-i7-13700","Core i7-13700",5,"LGA1700",null));
cpus.push(cpu("core-i7-13700f","Core i7-13700F",5,"LGA1700",null));
cpus.push(cpu("core-i7-13700k","Core i7-13700K",5,"LGA1700",null));
cpus.push(cpu("core-i7-13700kf","Core i7-13700KF",5,"LGA1700",null));
cpus.push(cpu("core-i7-14700","Core i7-14700",5,"LGA1700",null));
cpus.push(cpu("core-i7-14700f","Core i7-14700F",5,"LGA1700",null));
cpus.push(cpu("core-i7-14700k","Core i7-14700K",5,"LGA1700",null));
cpus.push(cpu("core-i7-14700kf","Core i7-14700KF",5,"LGA1700",null));
cpus.push(cpu("core-i9-9900","Core i9-9900",4,"LGA1151-v2",4));
cpus.push(cpu("core-i9-9900k","Core i9-9900K",4,"LGA1151-v2",4));
cpus.push(cpu("core-i9-9900kf","Core i9-9900KF",4,"LGA1151-v2",4));
cpus.push(cpu("core-i9-10850k","Core i9-10850K",4,"LGA1200",4));
cpus.push(cpu("core-i9-10900","Core i9-10900",4,"LGA1200",4));
cpus.push(cpu("core-i9-10900f","Core i9-10900F",4,"LGA1200",4));
cpus.push(cpu("core-i9-10900k","Core i9-10900K",4,"LGA1200",4));
cpus.push(cpu("core-i9-10900kf","Core i9-10900KF",4,"LGA1200",4));
cpus.push(cpu("core-i9-11900","Core i9-11900",4,"LGA1200",4));
cpus.push(cpu("core-i9-11900f","Core i9-11900F",4,"LGA1200",4));
cpus.push(cpu("core-i9-11900k","Core i9-11900K",4,"LGA1200",4));
cpus.push(cpu("core-i9-11900kf","Core i9-11900KF",4,"LGA1200",4));
cpus.push(cpu("core-i9-12900f","Core i9-12900F",6,"LGA1700",null));
cpus.push(cpu("core-i9-12900k","Core i9-12900K",6,"LGA1700",null));
cpus.push(cpu("core-i9-12900kf","Core i9-12900KF",6,"LGA1700",null));
cpus.push(cpu("core-i9-13900","Core i9-13900",6,"LGA1700",null));
cpus.push(cpu("core-i9-13900f","Core i9-13900F",6,"LGA1700",null));
cpus.push(cpu("core-i9-13900k","Core i9-13900K",6,"LGA1700",null));
cpus.push(cpu("core-i9-13900kf","Core i9-13900KF",6,"LGA1700",null));
cpus.push(cpu("core-i9-14900","Core i9-14900",6,"LGA1700",null));
cpus.push(cpu("core-i9-14900f","Core i9-14900F",6,"LGA1700",null));
cpus.push(cpu("core-i9-14900k","Core i9-14900K",6,"LGA1700",null));
cpus.push(cpu("core-i9-14900kf","Core i9-14900KF",6,"LGA1700",null));
cpus.push(cpu("core-ultra-5-225","Core Ultra 5 225",4,"LGA1851",5));
cpus.push(cpu("core-ultra-5-225f","Core Ultra 5 225F",4,"LGA1851",5));
cpus.push(cpu("core-ultra-5-235","Core Ultra 5 235",4,"LGA1851",5));
cpus.push(cpu("core-ultra-5-245","Core Ultra 5 245",4,"LGA1851",5));
cpus.push(cpu("core-ultra-5-245k","Core Ultra 5 245K",5,"LGA1851",5));
cpus.push(cpu("core-ultra-5-245kf","Core Ultra 5 245KF",5,"LGA1851",5));
cpus.push(cpu("core-ultra-5-250k-plus","Core Ultra 5 250K Plus",5,"LGA1851",5));
cpus.push(cpu("core-ultra-7-265","Core Ultra 7 265",5,"LGA1851",5));
cpus.push(cpu("core-ultra-7-265f","Core Ultra 7 265F",5,"LGA1851",5));
cpus.push(cpu("core-ultra-7-265k","Core Ultra 7 265K",5,"LGA1851",5));
cpus.push(cpu("core-ultra-7-265kf","Core Ultra 7 265KF",5,"LGA1851",5));
cpus.push(cpu("core-ultra-7-270k-plus","Core Ultra 7 270K Plus",5,"LGA1851",5));
cpus.push(cpu("core-ultra-9-285","Core Ultra 9 285",6,"LGA1851",5));
cpus.push(cpu("core-ultra-9-285k","Core Ultra 9 285K",6,"LGA1851",5));
cpus.push(cpu("pentium-gold-g6405","Pentium Gold G6405",1,"LGA1200",4));
cpus.push(cpu("ryzen-3-1300x","Ryzen 3 1300X",1,"AM4",4));
cpus.push(cpu("ryzen-3-2200g","Ryzen 3 2200G",1,"AM4",4));
cpus.push(cpu("ryzen-3-3100","Ryzen 3 3100",2,"AM4",4));
cpus.push(cpu("ryzen-3-3200g","Ryzen 3 3200G",1,"AM4",4));
cpus.push(cpu("ryzen-3-3300x","Ryzen 3 3300X",3,"AM4",4));
cpus.push(cpu("ryzen-3-4100","Ryzen 3 4100",2,"AM4",4));
cpus.push(cpu("ryzen-3-5300g","Ryzen 3 5300G",2,"AM4",4));
cpus.push(cpu("ryzen-5-1400","Ryzen 5 1400",1,"AM4",4));
cpus.push(cpu("ryzen-5-1500x","Ryzen 5 1500X",2,"AM4",4));
cpus.push(cpu("ryzen-5-1600x","Ryzen 5 1600X",2,"AM4",4));
cpus.push(cpu("ryzen-5-2400g","Ryzen 5 2400G",2,"AM4",4));
cpus.push(cpu("ryzen-5-2600","Ryzen 5 2600",3,"AM4",4));
cpus.push(cpu("ryzen-5-3400g","Ryzen 5 3400G",2,"AM4",4));
cpus.push(cpu("ryzen-5-3500","Ryzen 5 3500",3,"AM4",4));
cpus.push(cpu("ryzen-5-3500x","Ryzen 5 3500X",3,"AM4",4));
cpus.push(cpu("ryzen-5-4500","Ryzen 5 4500",3,"AM4",4));
cpus.push(cpu("ryzen-5-4600g","Ryzen 5 4600G",3,"AM4",4));
cpus.push(cpu("ryzen-5-5500gt","Ryzen 5 5500GT",3,"AM4",4));
cpus.push(cpu("ryzen-5-5500x3d","Ryzen 5 5500X3D",4,"AM4",4));
cpus.push(cpu("ryzen-5-5600gt","Ryzen 5 5600GT",4,"AM4",4));
cpus.push(cpu("ryzen-5-5600x","Ryzen 5 5600X",4,"AM4",4));
cpus.push(cpu("ryzen-5-5600x3d","Ryzen 5 5600X3D",4,"AM4",4));
cpus.push(cpu("ryzen-5-5600xt","Ryzen 5 5600XT",4,"AM4",4));
cpus.push(cpu("ryzen-5-7400f","Ryzen 5 7400F",4,"AM5",5));
cpus.push(cpu("ryzen-5-7500f","Ryzen 5 7500F",5,"AM5",5));
cpus.push(cpu("ryzen-5-7600x","Ryzen 5 7600X",5,"AM5",5));
cpus.push(cpu("ryzen-5-7600x3d","Ryzen 5 7600X3D",5,"AM5",5));
cpus.push(cpu("ryzen-5-8400f","Ryzen 5 8400F",4,"AM5",5));
cpus.push(cpu("ryzen-5-8500g","Ryzen 5 8500G",4,"AM5",5));
cpus.push(cpu("ryzen-5-8600g","Ryzen 5 8600G",4,"AM5",5));
cpus.push(cpu("ryzen-5-9500f","Ryzen 5 9500F",5,"AM5",5));
cpus.push(cpu("ryzen-5-9600","Ryzen 5 9600",5,"AM5",5));
cpus.push(cpu("ryzen-7-1700","Ryzen 7 1700",2,"AM4",4));
cpus.push(cpu("ryzen-7-1700x","Ryzen 7 1700X",2,"AM4",4));
cpus.push(cpu("ryzen-7-1800x","Ryzen 7 1800X",2,"AM4",4));
cpus.push(cpu("ryzen-7-2700","Ryzen 7 2700",3,"AM4",4));
cpus.push(cpu("ryzen-7-2700x","Ryzen 7 2700X",3,"AM4",4));
cpus.push(cpu("ryzen-7-3800x","Ryzen 7 3800X",3,"AM4",4));
cpus.push(cpu("ryzen-7-4700g","Ryzen 7 4700G",3,"AM4",4));
cpus.push(cpu("ryzen-7-5700","Ryzen 7 5700",3,"AM4",4));
cpus.push(cpu("ryzen-7-5700g","Ryzen 7 5700G",4,"AM4",4));
cpus.push(cpu("ryzen-7-5800x","Ryzen 7 5800X",4,"AM4",4));
cpus.push(cpu("ryzen-7-5800x3d","Ryzen 7 5800X3D",5,"AM4",4));
cpus.push(cpu("ryzen-7-5800xt","Ryzen 7 5800XT",4,"AM4",4));
cpus.push(cpu("ryzen-7-7700","Ryzen 7 7700",5,"AM5",5));
cpus.push(cpu("ryzen-7-7700x","Ryzen 7 7700X",5,"AM5",5));
cpus.push(cpu("ryzen-7-8700f","Ryzen 7 8700F",4,"AM5",5));
cpus.push(cpu("ryzen-7-8700g","Ryzen 7 8700G",4,"AM5",5));
cpus.push(cpu("ryzen-7-9700x","Ryzen 7 9700X",5,"AM5",5));
cpus.push(cpu("ryzen-9-3900x","Ryzen 9 3900X",3,"AM4",4));
cpus.push(cpu("ryzen-9-5900x","Ryzen 9 5900X",4,"AM4",4));
cpus.push(cpu("ryzen-9-5900xt","Ryzen 9 5900XT",4,"AM4",4));
cpus.push(cpu("ryzen-9-7900","Ryzen 9 7900",5,"AM5",5));
cpus.push(cpu("ryzen-9-7900x3d","Ryzen 9 7900X3D",6,"AM5",5));
cpus.push(cpu("ryzen-9-9900x","Ryzen 9 9900X",6,"AM5",5));
cpus.push(cpu("ryzen-9-9900x3d","Ryzen 9 9900X3D",6,"AM5",5));
cpus.push(cpu("xeon-e5-2650-v4","Xeon E5-2650 v4",1,"LGA2011-3",4));
cpus.push(cpu("xeon-e5-2670-v3","Xeon E5-2670 v3",1,"LGA2011-3",4));
cpus.push(cpu("xeon-e5-2680-v4","Xeon E5-2680 v4",1,"LGA2011-3",4));
gpus.push(gpu("geforce-gtx-750-ti","GeForce GTX 750 Ti",1,2,0));
gpus.push(gpu("geforce-gtx-950","GeForce GTX 950",1,2,0));
gpus.push(gpu("geforce-gtx-970","GeForce GTX 970",3,4,0));
gpus.push(gpu("geforce-gtx-980","GeForce GTX 980",3,4,0));
gpus.push(gpu("geforce-gtx-980-ti","GeForce GTX 980 Ti",3,6,0));
gpus.push(gpu("geforce-gtx-1050","GeForce GTX 1050",1,2,0));
gpus.push(gpu("geforce-gtx-1050-3-gb","GeForce GTX 1050 3 GB",1,3,0));
gpus.push(gpu("geforce-gtx-1060-3-gb","GeForce GTX 1060 3 GB",3,3,0));
gpus.push(gpu("geforce-gtx-1070","GeForce GTX 1070",3,8,0));
gpus.push(gpu("geforce-gtx-1080","GeForce GTX 1080",3,8,0));
gpus.push(gpu("geforce-gtx-1080-ti","GeForce GTX 1080 Ti",4,11,0));
gpus.push(gpu("geforce-gtx-1650","GeForce GTX 1650",2,4,0));
gpus.push(gpu("geforce-gtx-1650-super","GeForce GTX 1650 Super",2,4,0));
gpus.push(gpu("geforce-gtx-1660","GeForce GTX 1660",3,6,0));
gpus.push(gpu("geforce-gtx-1660-ti","GeForce GTX 1660 Ti",3,6,0));
gpus.push(gpu("geforce-rtx-2060-12-gb","GeForce RTX 2060 12 GB",4,12,1));
gpus.push(gpu("geforce-rtx-2070","GeForce RTX 2070",4,8,1));
gpus.push(gpu("geforce-rtx-2070-super","GeForce RTX 2070 Super",4,8,1));
gpus.push(gpu("geforce-rtx-2080-super","GeForce RTX 2080 Super",5,8,2));
gpus.push(gpu("geforce-rtx-2080-ti","GeForce RTX 2080 Ti",5,11,2));
gpus.push(gpu("geforce-rtx-3050-6-gb","GeForce RTX 3050 6 GB",3,6,1));
gpus.push(gpu("geforce-rtx-3050-8-gb","GeForce RTX 3050 8 GB",3,8,1));
gpus.push(gpu("geforce-rtx-3060-ti","GeForce RTX 3060 Ti",5,8,2));
gpus.push(gpu("geforce-rtx-3070-ti","GeForce RTX 3070 Ti",5,8,3));
gpus.push(gpu("geforce-rtx-3080","GeForce RTX 3080",6,10,3));
gpus.push(gpu("geforce-rtx-3090","GeForce RTX 3090",6,24,4));
gpus.push(gpu("geforce-rtx-3090-ti","GeForce RTX 3090 Ti",6,24,4));
gpus.push(gpu("geforce-rtx-4060-ti-8-gb","GeForce RTX 4060 Ti 8 GB",5,8,3));
gpus.push(gpu("geforce-rtx-4060-ti-16-gb","GeForce RTX 4060 Ti 16 GB",5,16,3));
gpus.push(gpu("geforce-rtx-4070-super","GeForce RTX 4070 Super",6,12,4));
gpus.push(gpu("geforce-rtx-4070-ti","GeForce RTX 4070 Ti",6,12,4));
gpus.push(gpu("geforce-rtx-4070-ti-super","GeForce RTX 4070 Ti Super",6,16,4));
gpus.push(gpu("geforce-rtx-4080-super","GeForce RTX 4080 Super",7,16,5));
gpus.push(gpu("geforce-rtx-4090","GeForce RTX 4090",7,24,5));
gpus.push(gpu("geforce-rtx-5050","GeForce RTX 5050",3,8,1));
gpus.push(gpu("geforce-rtx-5060","GeForce RTX 5060",4,8,2));
gpus.push(gpu("geforce-rtx-5060-ti-8-gb","GeForce RTX 5060 Ti 8 GB",5,8,3));
gpus.push(gpu("geforce-rtx-5060-ti-16-gb","GeForce RTX 5060 Ti 16 GB",5,16,3));
gpus.push(gpu("geforce-rtx-5070","GeForce RTX 5070",6,12,4));
gpus.push(gpu("geforce-rtx-5070-ti","GeForce RTX 5070 Ti",6,16,4));
gpus.push(gpu("geforce-rtx-5080","GeForce RTX 5080",7,16,5));
gpus.push(gpu("intel-arc-a580","Intel Arc A580",4,8,1));
gpus.push(gpu("intel-arc-a750","Intel Arc A750",4,8,1));
gpus.push(gpu("intel-arc-b580","Intel Arc B580",4,12,2));
gpus.push(gpu("radeon-rx-470","Radeon RX 470",3,4,0));
gpus.push(gpu("radeon-rx-480","Radeon RX 480",3,8,0));
gpus.push(gpu("radeon-rx-560","Radeon RX 560",2,4,0));
gpus.push(gpu("radeon-rx-570","Radeon RX 570",3,4,0));
gpus.push(gpu("radeon-rx-590","Radeon RX 590",3,8,0));
gpus.push(gpu("radeon-rx-5500-xt","Radeon RX 5500 XT",3,8,0));
gpus.push(gpu("radeon-rx-5600-xt","Radeon RX 5600 XT",4,6,0));
gpus.push(gpu("radeon-rx-6500-xt","Radeon RX 6500 XT",2,4,0));
gpus.push(gpu("radeon-rx-6650-xt","Radeon RX 6650 XT",4,8,1));
gpus.push(gpu("radeon-rx-6750-gre-10-gb","Radeon RX 6750 GRE 10 GB",4,10,1));
gpus.push(gpu("radeon-rx-6750-gre-12-gb","Radeon RX 6750 GRE 12 GB",4,12,1));
gpus.push(gpu("radeon-rx-6750-xt","Radeon RX 6750 XT",5,12,2));
gpus.push(gpu("radeon-rx-6800","Radeon RX 6800",5,16,2));
gpus.push(gpu("radeon-rx-6900-xt","Radeon RX 6900 XT",6,16,2));
gpus.push(gpu("radeon-rx-6950-xt","Radeon RX 6950 XT",6,16,2));
gpus.push(gpu("radeon-rx-7600-xt","Radeon RX 7600 XT",4,16,2));
gpus.push(gpu("radeon-rx-7700-xt","Radeon RX 7700 XT",5,12,2));
gpus.push(gpu("radeon-rx-7900-gre","Radeon RX 7900 GRE",6,16,3));
gpus.push(gpu("radeon-rx-7900-xt","Radeon RX 7900 XT",6,20,3));
gpus.push(gpu("radeon-rx-9060-xt-8-gb","Radeon RX 9060 XT 8 GB",5,8,2));
gpus.push(gpu("radeon-rx-9060-xt-16-gb","Radeon RX 9060 XT 16 GB",5,16,2));
gpus.push(gpu("radeon-rx-9070","Radeon RX 9070",6,16,3));
gpus.push(gpu("radeon-rx-9070-gre","Radeon RX 9070 GRE",5,12,3));
gpus.push(gpu("radeon-rx-9070-xt","Radeon RX 9070 XT",6,16,3));
gpus.push(gpu("radeon-rx-vega-56","Radeon RX Vega 56",3,8,0));
gpus.push(gpu("radeon-rx-vega-64","Radeon RX Vega 64",3,8,0));
games.push({"id":"lol","name":"League of Legends","source":"https://support.riotgames.com/en-us/league-of-legends/performance/minimum-and-recommended-system-requirements-league-of-legends","official":"Requisitos de Riot Games (suporte); ver níveis na página.","min":{"cpu":0,"gpu":0,"ram":2,"vram":1},"base":{"cpu":1,"gpu":0,"ram":4,"vram":1},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":true,"dual":false,"requiredStorage":0,"rt":false,"focus":"cpu","fast144":false});
games.push({"id":"cod","name":"Call of Duty (Black Ops / Warzone)","source":"https://store.steampowered.com/app/1938090/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":3,"ram":8,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":1,"rt":false,"focus":"cpu","fast144":false});
games.push({"id":"bf6","name":"Battlefield 6","source":"https://store.steampowered.com/app/2807960/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":3,"gpu":3,"ram":16,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"cpu","fast144":true});
games.push({"id":"apex","name":"Apex Legends","source":"https://store.steampowered.com/app/1172470/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":1,"ram":6,"vram":0},"base":{"cpu":1,"gpu":2,"ram":8,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"cpu","fast144":false});
games.push({"id":"r6","name":"Rainbow Six Siege X","source":"https://store.steampowered.com/app/359550/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":2,"gpu":2,"ram":8,"vram":0},"base":{"cpu":3,"gpu":3,"ram":8,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"cpu","fast144":false});
games.push({"id":"pubg","name":"PUBG: Battlegrounds","source":"https://store.steampowered.com/app/578080/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":2,"ram":8,"vram":0},"base":{"cpu":2,"gpu":2,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"cpu","fast144":false});
games.push({"id":"rivals","name":"Marvel Rivals","source":"https://store.steampowered.com/app/2767030/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":2,"gpu":3,"ram":16,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"cpu","fast144":false});
games.push({"id":"fc26","name":"EA Sports FC 26","source":"https://store.steampowered.com/app/3405690/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":2,"gpu":2,"ram":8,"vram":0},"base":{"cpu":2,"gpu":2,"ram":12,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":false});
games.push({"id":"rdr2","name":"Red Dead Redemption 2","source":"https://store.steampowered.com/app/1174180/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":2,"ram":8,"vram":0},"base":{"cpu":2,"gpu":2,"ram":12,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"eldenring","name":"Elden Ring","source":"https://store.steampowered.com/app/1245620/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":3,"gpu":3,"ram":12,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":0,"ultraGpu":1,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"wukong","name":"Black Myth: Wukong","source":"https://store.steampowered.com/app/2358720/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":2,"gpu":3,"ram":16,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"hogwarts","name":"Hogwarts Legacy","source":"https://store.steampowered.com/app/990080/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":2,"ram":16,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"witcher3","name":"The Witcher 3 (versão nova)","source":"https://store.steampowered.com/app/292030/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":3,"gpu":3,"ram":12,"vram":6},"base":{"cpu":3,"gpu":3,"ram":16,"vram":6},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":1,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"fh5","name":"Forza Horizon 5","source":"https://store.steampowered.com/app/1551360/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":3,"ram":8,"vram":0},"base":{"cpu":2,"gpu":3,"ram":16,"vram":0},"highGpu":0,"ultraGpu":1,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"mhwilds","name":"Monster Hunter Wilds","source":"https://store.steampowered.com/app/2246340/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":3,"gpu":3,"ram":16,"vram":6},"base":{"cpu":3,"gpu":4,"ram":16,"vram":6},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":1,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"bg3","name":"Baldur's Gate 3","source":"https://store.steampowered.com/app/1086940/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":3,"ram":8,"vram":4},"base":{"cpu":3,"gpu":3,"ram":16,"vram":4},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":1,"rt":false,"focus":"cpu","fast144":true});
games.push({"id":"palworld","name":"Palworld","source":"https://store.steampowered.com/app/1623730/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":3,"gpu":3,"ram":16,"vram":0},"base":{"cpu":4,"gpu":4,"ram":32,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":1,"rt":false,"focus":"cpu","fast144":true});
games.push({"id":"ghost","name":"Ghost of Tsushima","source":"https://store.steampowered.com/app/2215430/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":2,"ram":8,"vram":0},"base":{"cpu":3,"gpu":3,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
games.push({"id":"spiderman","name":"Marvel's Spider-Man Remastered","source":"https://store.steampowered.com/app/1817070/","official":"Requisitos de Steam; ver níveis na página.","min":{"cpu":1,"gpu":1,"ram":8,"vram":0},"base":{"cpu":1,"gpu":2,"ram":16,"vram":0},"highGpu":1,"ultraGpu":2,"highCpu":0,"fastCpu":1,"fastGpu":1,"igpu":false,"dual":false,"requiredStorage":0,"rt":false,"focus":"gpu","fast144":true});
// grau de sustentação da classe: O original, A mesma peça, B apoiada, C a revisar
const GRAU={"athlon-3000g":"B","core-i3-2120":"C","core-i3-3220":"A","i3-4130":"O","i3-4150":"O","core-i3-4160":"B","core-i3-4170":"B","core-i3-6100":"C","core-i3-6300":"C","core-i3-7100":"C","core-i3-8100":"C","core-i3-8300":"C","core-i3-8350k":"C","core-i3-9100":"C","core-i3-9100f":"C","core-i3-10100":"C","core-i3-10100f":"C","core-i3-10105":"C","core-i3-10105f":"C","core-i3-10300":"C","core-i3-12100":"B","core-i3-12100f":"B","core-i3-12300":"B","core-i3-13100":"B","core-i3-13100f":"B","core-i3-14100":"B","core-i3-14100f":"B","core-i5-2400":"C","core-i5-2500k":"C","i5-3470":"O","core-i5-3550":"B","core-i5-3570":"B","core-i5-4430":"B","core-i5-4440":"B","core-i5-4460":"B","core-i5-4570":"B","core-i5-4590":"B","core-i5-4670":"B","core-i5-4670k":"B","core-i5-4690":"B","core-i5-4690k":"B","core-i5-6400":"C","core-i5-6500":"C","core-i5-6600":"C","core-i5-6600k":"B","core-i5-7400":"C","core-i5-7500":"C","core-i5-7600":"C","core-i5-7600k":"B","core-i5-8400":"B","core-i5-8500":"B","core-i5-8600":"B","core-i5-8600k":"B","core-i5-9400":"A","i5-9400f":"O","core-i5-9500":"B","core-i5-9500f":"B","core-i5-9600":"A","i5-9600k":"O","core-i5-9600kf":"A","core-i5-10400":"A","i5-10400f":"O","core-i5-10500":"B","core-i5-10600":"B","i5-10600k":"O","core-i5-10600kf":"A","core-i5-11400":"C","core-i5-11400f":"C","core-i5-11500":"C","core-i5-11600":"C","core-i5-11600k":"C","core-i5-11600kf":"C","core-i5-12400":"A","i5-12400f":"O","core-i5-12500":"B","core-i5-12600":"B","core-i5-12600k":"C","core-i5-12600kf":"C","core-i5-13400":"C","core-i5-13400f":"C","core-i5-13500":"C","core-i5-13600":"C","core-i5-13600k":"C","core-i5-13600kf":"C","core-i5-14400":"C","core-i5-14400f":"C","core-i5-14500":"C","core-i5-14600":"C","core-i5-14600k":"C","core-i5-14600kf":"C","core-i7-2600":"B","i7-3770":"O","i7-4770":"O","core-i7-4770k":"A","i7-4790":"O","core-i7-4790k":"A","i7-6700":"O","core-i7-6700k":"A","core-i7-7700":"B","core-i7-7700k":"B","i7-8700":"O","core-i7-8700k":"A","i7-9700":"O","core-i7-9700f":"A","core-i7-9700k":"A","core-i7-9700kf":"A","core-i7-10700":"A","i7-10700f":"O","core-i7-10700k":"A","core-i7-10700kf":"A","core-i7-11700":"C","core-i7-11700f":"C","core-i7-11700k":"C","core-i7-11700kf":"C","i7-12700":"O","core-i7-12700f":"A","core-i7-12700k":"A","core-i7-12700kf":"A","core-i7-13700":"C","core-i7-13700f":"C","core-i7-13700k":"C","core-i7-13700kf":"C","core-i7-14700":"C","core-i7-14700f":"C","core-i7-14700k":"C","core-i7-14700kf":"C","core-i9-9900":"B","core-i9-9900k":"B","core-i9-9900kf":"B","core-i9-10850k":"B","core-i9-10900":"B","core-i9-10900f":"B","core-i9-10900k":"B","core-i9-10900kf":"B","core-i9-11900":"C","core-i9-11900f":"C","core-i9-11900k":"C","core-i9-11900kf":"C","i9-12900":"O","core-i9-12900f":"A","core-i9-12900k":"A","core-i9-12900kf":"A","core-i9-13900":"B","core-i9-13900f":"B","core-i9-13900k":"B","core-i9-13900kf":"B","core-i9-14900":"B","core-i9-14900f":"B","core-i9-14900k":"B","core-i9-14900kf":"B","core-ultra-5-225":"C","core-ultra-5-225f":"C","core-ultra-5-235":"C","core-ultra-5-245":"C","core-ultra-5-245k":"C","core-ultra-5-245kf":"C","core-ultra-5-250k-plus":"C","core-ultra-7-265":"C","core-ultra-7-265f":"C","core-ultra-7-265k":"C","core-ultra-7-265kf":"C","core-ultra-7-270k-plus":"C","core-ultra-9-285":"C","core-ultra-9-285k":"C","pentium-gold-g6405":"C","r3-1200":"O","ryzen-3-1300x":"B","ryzen-3-2200g":"C","ryzen-3-3100":"C","ryzen-3-3200g":"C","ryzen-3-3300x":"B","ryzen-3-4100":"C","ryzen-3-5300g":"C","ryzen-5-1400":"B","ryzen-5-1500x":"B","r5-1600":"O","ryzen-5-1600x":"A","ryzen-5-2400g":"C","ryzen-5-2600":"B","r5-2600x":"O","ryzen-5-3400g":"C","ryzen-5-3500":"C","ryzen-5-3500x":"C","r5-3600":"O","r5-3600x":"O","ryzen-5-4500":"C","ryzen-5-4600g":"C","r5-5500":"O","ryzen-5-5500gt":"C","ryzen-5-5500x3d":"C","r5-5600":"O","r5-5600g":"O","ryzen-5-5600gt":"A","ryzen-5-5600x":"A","ryzen-5-5600x3d":"C","ryzen-5-5600xt":"A","ryzen-5-7400f":"C","ryzen-5-7500f":"B","r5-7600":"O","ryzen-5-7600x":"A","ryzen-5-7600x3d":"B","ryzen-5-8400f":"C","ryzen-5-8500g":"C","ryzen-5-8600g":"C","ryzen-5-9500f":"B","ryzen-5-9600":"B","r5-9600x":"O","ryzen-7-1700":"B","ryzen-7-1700x":"B","ryzen-7-1800x":"B","ryzen-7-2700":"B","ryzen-7-2700x":"B","r7-3700x":"O","ryzen-7-3800x":"A","ryzen-7-4700g":"C","ryzen-7-5700":"C","ryzen-7-5700g":"B","r7-5700x":"O","r7-5700x3d":"O","ryzen-7-5800x":"B","ryzen-7-5800x3d":"B","ryzen-7-5800xt":"B","ryzen-7-7700":"B","ryzen-7-7700x":"B","r7-7800x3d":"O","ryzen-7-8700f":"C","ryzen-7-8700g":"C","ryzen-7-9700x":"B","r7-9800x3d":"O","ryzen-9-3900x":"B","ryzen-9-5900x":"B","ryzen-9-5900xt":"B","ryzen-9-7900":"B","r9-7900x":"O","ryzen-9-7900x3d":"B","ryzen-9-9900x":"B","ryzen-9-9900x3d":"B","xeon-e5-2650-v4":"C","xeon-e5-2670-v3":"C","xeon-e5-2680-v4":"C","gt730":"O","gt1030":"O","geforce-gtx-750-ti":"C","geforce-gtx-950":"C","gtx960":"O","geforce-gtx-970":"B","geforce-gtx-980":"B","geforce-gtx-980-ti":"C","geforce-gtx-1050":"C","geforce-gtx-1050-3-gb":"C","gtx1050ti":"O","geforce-gtx-1060-3-gb":"B","gtx1060-6":"O","geforce-gtx-1070":"B","gtx1070ti":"O","geforce-gtx-1080":"C","geforce-gtx-1080-ti":"B","gtx1630":"O","geforce-gtx-1650":"C","geforce-gtx-1650-super":"C","geforce-gtx-1660":"B","gtx1660s":"O","geforce-gtx-1660-ti":"B","rtx2060":"O","geforce-rtx-2060-12-gb":"B","rtx2060s":"O","geforce-rtx-2070":"B","geforce-rtx-2070-super":"C","rtx2080":"O","geforce-rtx-2080-super":"B","geforce-rtx-2080-ti":"C","geforce-rtx-3050-6-gb":"C","geforce-rtx-3050-8-gb":"C","rtx3060-8":"O","rtx3060-12":"O","geforce-rtx-3060-ti":"B","rtx3070":"O","geforce-rtx-3070-ti":"B","geforce-rtx-3080":"C","rtx3080ti":"O","geforce-rtx-3090":"B","geforce-rtx-3090-ti":"C","rtx4060":"O","geforce-rtx-4060-ti-8-gb":"B","geforce-rtx-4060-ti-16-gb":"B","rtx4070":"O","geforce-rtx-4070-super":"B","geforce-rtx-4070-ti":"C","geforce-rtx-4070-ti-super":"C","rtx4080":"O","geforce-rtx-4080-super":"A","geforce-rtx-4090":"C","geforce-rtx-5050":"C","geforce-rtx-5060":"C","geforce-rtx-5060-ti-8-gb":"C","geforce-rtx-5060-ti-16-gb":"C","geforce-rtx-5070":"C","geforce-rtx-5070-ti":"C","geforce-rtx-5080":"C","rtx5090":"O","arc-a380":"O","intel-arc-a580":"B","intel-arc-a750":"B","arc-a770-16":"O","intel-arc-b580":"B","radeon-rx-470":"B","radeon-rx-480":"B","radeon-rx-560":"C","radeon-rx-570":"C","rx580-8":"O","radeon-rx-590":"B","radeon-rx-5500-xt":"B","radeon-rx-5600-xt":"B","rx5700":"O","rx5700xt":"O","rx6400":"O","radeon-rx-6500-xt":"C","rx6600":"O","rx6600xt":"O","radeon-rx-6650-xt":"B","rx6700xt":"O","radeon-rx-6750-gre-10-gb":"C","radeon-rx-6750-gre-12-gb":"C","radeon-rx-6750-xt":"B","radeon-rx-6800":"C","rx6800xt":"O","radeon-rx-6900-xt":"B","radeon-rx-6950-xt":"B","rx7600":"O","radeon-rx-7600-xt":"C","radeon-rx-7700-xt":"C","rx7800xt":"O","radeon-rx-7900-gre":"B","radeon-rx-7900-xt":"C","rx7900xtx":"O","radeon-rx-9060-xt-8-gb":"C","radeon-rx-9060-xt-16-gb":"C","radeon-rx-9070":"C","radeon-rx-9070-gre":"C","radeon-rx-9070-xt":"C","radeon-rx-vega-56":"B","radeon-rx-vega-64":"C"};
for(const x of [...cpus,...gpus])x.grade=GRAU[x.id]||"O";
// níveis publicados pelos estúdios
const NIVEIS={"cyberpunk":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":true,"noCap":false,"cpu":["i7-6700","r5-1600"],"gpu":["gtx1060-6","rx580-8","arc-a380"],"gpuExact":["gtx1060-6","rx580-8","arc-a380"],"cpuNames":["Core i7-6700","Ryzen 5 1600"],"gpuNames":["GeForce GTX 1060 6 GB","Radeon RX 580","Intel Arc A380"],"ram":12,"vram":6,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":true,"noCap":false,"cpu":["i7-12700","r7-7800x3d"],"gpu":["rtx2060s","rx5700xt","arc-a770-16"],"gpuExact":["rtx2060s","rx5700xt","arc-a770-16"],"cpuNames":["Core i7-12700","Ryzen 7 7800X3D"],"gpuNames":["GeForce RTX 2060 Super","Radeon RX 5700 XT","Intel Arc A770"],"ram":16,"vram":8,"storage":1},{"name":"Ultra","resolution":2160,"preset":"ultra","fps":60,"published":true,"noCap":false,"cpu":["i9-12900","r9-7900x"],"gpu":["geforce-rtx-3080","rx7900xtx"],"gpuExact":["rx7900xtx"],"cpuNames":["Core i9-12900","Ryzen 9 7900X"],"gpuNames":["Radeon RX 7900 XTX"],"ram":20,"vram":12,"storage":2},{"name":"Ray Tracing Baixo","rt":true,"resolution":1080,"preset":"baixo","fps":30,"published":true,"cpu":["i7-9700","r5-5600"],"gpu":["rtx2060","rx6800xt","intel-arc-a750"],"ram":16,"vram":8,"storage":1},{"name":"Ray Tracing Ultra","rt":true,"resolution":1080,"preset":"ultra","fps":60,"published":true,"cpu":["i9-12900","r9-7900x"],"gpu":["rtx3080ti","rx7900xtx"],"ram":20,"vram":12,"storage":2}],"starfield":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"cpu":["r5-2600x"],"gpu":["rx5700","gtx1070ti"],"ram":16,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"baixo","fps":60,"published":false,"cpu":["r5-3600x","i5-10600k"],"gpu":["rx6800xt","rtx2080"],"ram":16,"storage":1}],"gta-legacy":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"ram":4},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"ram":8}],"fortnite":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":[],"gpu":[],"gpuExact":[],"cpuNames":["Core i3-3225"],"gpuNames":[],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"baixo","fps":60,"published":false,"noCap":false,"cpu":[],"gpu":["gtx960"],"gpuExact":["gtx960"],"cpuNames":["Core i5-7300U","Ryzen 3 3300U"],"gpuNames":["GeForce GTX 960"],"ram":16,"vram":2,"storage":1},{"name":"Qualidade Épica","resolution":1080,"preset":"ultra","fps":60,"published":false,"noCap":false,"cpu":["i7-8700","r7-3700x"],"gpu":["rtx3070","rx6700xt"],"gpuExact":["rtx3070","rx6700xt"],"cpuNames":["Core i7-8700","Ryzen 7 3700X"],"gpuNames":["GeForce RTX 3070","Radeon RX 6700 XT"],"ram":16,"vram":8,"storage":1}],"valorant":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":[],"gpu":[],"gpuExact":[],"cpuNames":["Core i3-540","Athlon 200GE"],"gpuNames":["Intel HD Graphics 4000"],"ram":4,"vram":1},{"name":"Recomendado","resolution":1080,"preset":"baixo","fps":60,"published":false,"noCap":false,"cpu":["i3-4150","r3-1200"],"gpu":["gt730"],"gpuExact":["gt730"],"cpuNames":["Core i3-4150","Ryzen 3 1200"],"gpuNames":["GeForce GT 730"],"ram":4,"vram":1},{"name":"Topo de linha","resolution":1080,"preset":"baixo","fps":144,"published":false,"noCap":false,"cpu":["i5-9400f","r5-2600x"],"gpu":["gtx1050ti"],"gpuExact":["gtx1050ti"],"cpuNames":["Core i5-9400F","Ryzen 5 2600X"],"gpuNames":["GeForce GTX 1050 Ti","Radeon R7 370"],"ram":4,"vram":1}],"lol":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":[],"gpu":[],"gpuExact":[],"cpuNames":["Core i3-530","FX-4100"],"gpuNames":["Intel HD Graphics 4600"],"ram":2,"vram":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["r3-1200"],"gpu":[],"gpuExact":[],"cpuNames":["Core i5-8250U","Ryzen 3 1200"],"gpuNames":["Intel UHD Graphics 630"],"ram":4,"vram":2,"storage":1}],"cod":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["ryzen-5-1400","core-i5-6600"],"gpu":["radeon-rx-470","geforce-gtx-970","gtx1060-6","intel-arc-a580"],"gpuExact":["radeon-rx-470","geforce-gtx-970","gtx1060-6","intel-arc-a580"],"cpuNames":["Ryzen 5 1400","Core i5-6600"],"gpuNames":["Radeon RX 470","GeForce GTX 970","GeForce GTX 1060 6 GB","Intel Arc A580"],"ram":8,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["r5-3600","core-i7-8700k"],"gpu":["rx6600xt","rtx3060-12","intel-arc-b580"],"gpuExact":["rx6600xt","rtx3060-12","intel-arc-b580"],"cpuNames":["Ryzen 5 3600","Core i7-8700K"],"gpuNames":["Radeon RX 6600 XT","GeForce RTX 3060 12 GB","Intel Arc B580"],"ram":16,"storage":1}],"bf6":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-8400","ryzen-5-2600"],"gpu":["rtx2060","radeon-rx-5600-xt","arc-a380"],"gpuExact":["rtx2060","radeon-rx-5600-xt","arc-a380"],"cpuNames":["Core i5-8400","Ryzen 5 2600"],"gpuNames":["GeForce RTX 2060","Radeon RX 5600 XT","Intel Arc A380"],"ram":16},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i7-10700","r7-3700x"],"gpu":["geforce-rtx-3060-ti","rx6700xt","intel-arc-b580"],"gpuExact":["geforce-rtx-3060-ti","rx6700xt","intel-arc-b580"],"cpuNames":["Core i7-10700","Ryzen 7 3700X"],"gpuNames":["GeForce RTX 3060 Ti","Radeon RX 6700 XT","Intel Arc B580"],"ram":16}],"apex":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i3-6300"],"gpu":["geforce-gtx-950"],"gpuExact":["geforce-gtx-950"],"cpuNames":["Core i3-6300","FX-4350"],"gpuNames":["GeForce GTX 950"],"ram":6},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":[],"gpu":["geforce-gtx-970"],"gpuExact":["geforce-gtx-970"],"cpuNames":[],"gpuNames":["Radeon R9 290","GeForce GTX 970"],"ram":8}],"r6":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["ryzen-3-3100","core-i3-8100"],"gpu":["geforce-gtx-1650","radeon-rx-5500-xt","arc-a380"],"gpuExact":["geforce-gtx-1650","radeon-rx-5500-xt","arc-a380"],"cpuNames":["Ryzen 3 3100","Core i3-8100"],"gpuNames":["GeForce GTX 1650","Radeon RX 5500 XT","Intel Arc A380"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["r5-3600","core-i5-10400"],"gpu":["rtx2060","rx6600"],"gpuExact":["rtx2060","rx6600"],"cpuNames":["Ryzen 5 3600","Core i5-10400"],"gpuNames":["GeForce RTX 2060","Radeon RX 6600"],"ram":8}],"pubg":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-4430"],"gpu":["gtx960"],"gpuExact":["gtx960"],"cpuNames":["Core i5-4430","FX-6300"],"gpuNames":["GeForce GTX 960","Radeon R7 370"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i5-6600k","r5-1600"],"gpu":["rx580-8","geforce-gtx-1060-3-gb"],"gpuExact":["rx580-8","geforce-gtx-1060-3-gb"],"cpuNames":["Core i5-6600K","Ryzen 5 1600"],"gpuNames":["Radeon RX 580","GeForce GTX 1060 3 GB"],"ram":16}],"rivals":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-6600k","ryzen-5-1600x"],"gpu":["gtx1060-6","rx580-8","arc-a380"],"gpuExact":["gtx1060-6","rx580-8","arc-a380"],"cpuNames":["Core i5-6600K","Ryzen 5 1600X"],"gpuNames":["GeForce GTX 1060 6 GB","Radeon RX 580","Intel Arc A380"],"ram":16},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i5-10400","ryzen-5-5600x"],"gpu":["rtx2060s","rx5700xt","intel-arc-a750"],"gpuExact":["rtx2060s","rx5700xt","intel-arc-a750"],"cpuNames":["Core i5-10400","Ryzen 5 5600X"],"gpuNames":["GeForce RTX 2060 Super","Radeon RX 5700 XT","Intel Arc A750"],"ram":16,"storage":1}],"fc26":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["r5-1600","core-i5-6600k"],"gpu":["radeon-rx-570","gtx1050ti"],"gpuExact":["radeon-rx-570","gtx1050ti"],"cpuNames":["Ryzen 5 1600","Core i5-6600K"],"gpuNames":["Radeon RX 570","GeForce GTX 1050 Ti"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["ryzen-7-2700x","i7-6700"],"gpu":["radeon-rx-5600-xt","geforce-gtx-1660"],"gpuExact":["radeon-rx-5600-xt","geforce-gtx-1660"],"cpuNames":["Ryzen 7 2700X","Core i7-6700"],"gpuNames":["Radeon RX 5600 XT","GeForce GTX 1660"],"ram":12}],"gta-enhanced":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["i7-4770"],"gpu":["gtx1630","rx6400"],"gpuExact":["gtx1630","rx6400"],"cpuNames":["Core i7-4770","FX-9590"],"gpuNames":["GeForce GTX 1630","Radeon RX 6400"],"ram":8,"vram":4,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["i5-9600k","r5-3600"],"gpu":["rtx3060-12","rx6600xt","rtx3060-8"],"gpuExact":["rtx3060-12","rx6600xt","rtx3060-8"],"cpuNames":["Core i5-9600K","Ryzen 5 3600"],"gpuNames":["GeForce RTX 3060 12 GB","Radeon RX 6600 XT","GeForce RTX 3060 8 GB"],"ram":16,"vram":8,"storage":1}],"rdr2":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-2500k"],"gpu":[],"gpuExact":[],"cpuNames":["Core i5-2500K","FX-6300"],"gpuNames":["GeForce GTX 770"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i7-4770k","ryzen-5-1500x"],"gpu":["gtx1060-6","radeon-rx-480"],"gpuExact":["gtx1060-6","radeon-rx-480"],"cpuNames":["Core i7-4770K","Ryzen 5 1500X"],"gpuNames":["GeForce GTX 1060 6 GB","Radeon RX 480"],"ram":12}],"eldenring":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-8400","ryzen-3-3300x"],"gpu":["rx580-8","geforce-gtx-1060-3-gb"],"gpuExact":["rx580-8","geforce-gtx-1060-3-gb"],"cpuNames":["Core i5-8400","Ryzen 3 3300X"],"gpuNames":["Radeon RX 580","GeForce GTX 1060 3 GB"],"ram":12},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i7-8700k","r5-3600x"],"gpu":["geforce-gtx-1070","radeon-rx-vega-56"],"gpuExact":["geforce-gtx-1070","radeon-rx-vega-56"],"cpuNames":["Core i7-8700K","Ryzen 5 3600X"],"gpuNames":["GeForce GTX 1070","Radeon RX Vega 56"],"ram":16}],"wukong":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":true,"cpu":["core-i5-8400","r5-1600"],"gpu":["gtx1060-6","rx580-8"],"gpuExact":["gtx1060-6","rx580-8"],"cpuNames":["Core i5-8400","Ryzen 5 1600"],"gpuNames":["GeForce GTX 1060 6 GB","Radeon RX 580"],"ram":16},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":true,"cpu":["i7-9700","r5-5500"],"gpu":["rtx2060","rx5700xt","intel-arc-a750"],"gpuExact":["rtx2060","rx5700xt","intel-arc-a750"],"cpuNames":["Core i7-9700","Ryzen 5 5500"],"gpuNames":["GeForce RTX 2060","Radeon RX 5700 XT","Intel Arc A750"],"ram":16,"storage":1}],"hogwarts":[{"name":"Mínimo","resolution":720,"preset":"baixo","fps":30,"published":true,"noCap":false,"cpu":["core-i5-6600","ryzen-5-1400"],"gpu":["gtx960","radeon-rx-470"],"gpuExact":["radeon-rx-470"],"cpuNames":["Core i5-6600","Ryzen 5 1400"],"gpuNames":["Radeon RX 470"],"ram":16},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":true,"noCap":false,"cpu":["i7-8700","r5-3600"],"gpu":["geforce-gtx-1080-ti","rx5700xt","arc-a770-16"],"gpuExact":["geforce-gtx-1080-ti","rx5700xt","arc-a770-16"],"cpuNames":["Core i7-8700","Ryzen 5 3600"],"gpuNames":["GeForce GTX 1080 Ti","Radeon RX 5700 XT","Intel Arc A770"],"ram":16,"storage":1}],"witcher3":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-8400","ryzen-5-2600"],"gpu":["geforce-gtx-1660","radeon-rx-5500-xt","intel-arc-a580"],"gpuExact":["geforce-gtx-1660","intel-arc-a580"],"cpuNames":["Core i5-8400","Ryzen 5 2600"],"gpuNames":["GeForce GTX 1660","Intel Arc A580"],"ram":12,"vram":6,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i7-8700k","r5-3600x"],"gpu":["rtx2060s","rx6600xt","intel-arc-b580"],"gpuExact":["rtx2060s","rx6600xt","intel-arc-b580"],"cpuNames":["Core i7-8700K","Ryzen 5 3600X"],"gpuNames":["GeForce RTX 2060 Super","Radeon RX 6600 XT","Intel Arc B580"],"ram":16,"vram":8,"storage":1}],"fh5":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-4460","r3-1200"],"gpu":["geforce-gtx-970","radeon-rx-470","arc-a380"],"gpuExact":["geforce-gtx-970","radeon-rx-470","arc-a380"],"cpuNames":["Core i5-4460","Ryzen 3 1200"],"gpuNames":["GeForce GTX 970","Radeon RX 470","Intel Arc A380"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i5-8400","ryzen-5-1500x"],"gpu":["geforce-gtx-1070","radeon-rx-590","intel-arc-a750"],"gpuExact":["geforce-gtx-1070","radeon-rx-590","intel-arc-a750"],"cpuNames":["Core i5-8400","Ryzen 5 1500X"],"gpuNames":["GeForce GTX 1070","Radeon RX 590","Intel Arc A750"],"ram":16}],"mhwilds":[{"name":"Mínimo","resolution":720,"preset":"baixo","fps":30,"published":true,"noCap":false,"cpu":["core-i5-10400","core-i3-12100","r5-3600"],"gpu":["geforce-gtx-1660","radeon-rx-5500-xt"],"gpuExact":["geforce-gtx-1660"],"cpuNames":["Core i5-10400","Core i3-12100","Ryzen 5 3600"],"gpuNames":["GeForce GTX 1660"],"ram":16,"vram":6,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"medio","fps":60,"published":true,"noCap":true,"cpu":["core-i5-10400","core-i3-12100","r5-3600"],"gpu":["rtx2060s","rx6600"],"gpuExact":["rtx2060s","rx6600"],"cpuNames":["Core i5-10400","Core i3-12100","Ryzen 5 3600"],"gpuNames":["GeForce RTX 2060 Super","Radeon RX 6600"],"ram":16,"vram":8,"storage":1}],"bg3":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i5-4690"],"gpu":["geforce-gtx-970","radeon-rx-480","arc-a380"],"gpuExact":["geforce-gtx-970","radeon-rx-480","arc-a380"],"cpuNames":["Core i5-4690","FX-8350"],"gpuNames":["GeForce GTX 970","Radeon RX 480","Intel Arc A380"],"ram":8,"vram":4,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i7-8700k","r5-3600"],"gpu":["rtx2060s","rx5700xt","intel-arc-a580"],"gpuExact":["rtx2060s","rx5700xt","intel-arc-a580"],"cpuNames":["Core i7-8700K","Ryzen 5 3600"],"gpuNames":["GeForce RTX 2060 Super","Radeon RX 5700 XT","Intel Arc A580"],"ram":16,"vram":8,"storage":1}],"palworld":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["i5-9400f"],"gpu":["geforce-gtx-1660"],"gpuExact":["geforce-gtx-1660"],"cpuNames":["Core i5-9400F"],"gpuNames":["GeForce GTX 1660"],"ram":16,"storage":1},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i5-12400","ryzen-5-5600x"],"gpu":["geforce-rtx-3060-ti","rx6700xt"],"gpuExact":["geforce-rtx-3060-ti","rx6700xt"],"cpuNames":["Core i5-12400","Ryzen 5 5600X"],"gpuNames":["GeForce RTX 3060 Ti","Radeon RX 6700 XT"],"ram":32,"storage":1}],"ghost":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i3-7100","r3-1200"],"gpu":["gtx960","radeon-rx-5500-xt"],"gpuExact":["gtx960","radeon-rx-5500-xt"],"cpuNames":["Core i3-7100","Ryzen 3 1200"],"gpuNames":["GeForce GTX 960","Radeon RX 5500 XT"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i5-8600","r5-3600"],"gpu":["rtx2060","radeon-rx-5600-xt"],"gpuExact":["rtx2060","radeon-rx-5600-xt"],"cpuNames":["Core i5-8600","Ryzen 5 3600"],"gpuNames":["GeForce RTX 2060","Radeon RX 5600 XT"],"ram":16,"storage":1}],"spiderman":[{"name":"Mínimo","resolution":1080,"preset":"baixo","fps":30,"published":false,"noCap":false,"cpu":["core-i3-4160"],"gpu":["geforce-gtx-950","radeon-rx-470"],"gpuExact":["geforce-gtx-950","radeon-rx-470"],"cpuNames":["Core i3-4160"],"gpuNames":["GeForce GTX 950","Radeon RX 470"],"ram":8},{"name":"Recomendado","resolution":1080,"preset":"alto","fps":60,"published":false,"noCap":false,"cpu":["core-i5-4670","r5-1600"],"gpu":["gtx1060-6","rx580-8"],"gpuExact":["gtx1060-6","rx580-8"],"cpuNames":["Core i5-4670","Ryzen 5 1600"],"gpuNames":["GeForce GTX 1060 6 GB","Radeon RX 580"],"ram":16}]};
for(const g of games)g.levels=NIVEIS[g.id]||[];
