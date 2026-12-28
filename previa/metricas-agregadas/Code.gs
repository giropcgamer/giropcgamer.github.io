/**
 * Protótipo de contador agregado para Apps Script (NÃO implantado).
 * Configure a propriedade privada METRICS_SHEET_ID com o ID de uma planilha dedicada.
 * Somente doPost grava totais diários; doGet jamais retorna dados da planilha.
 * Nenhum cookie, IP, agente de usuário, identificador, URL ou texto livre é armazenado.
 */
const GAMES = ["fortnite","valorant","lol","cod","warzone","bf6","apex","r6","pubg","rivals","fc26","gta5","rdr2","cyberpunk","eldenring","wukong","hogwarts","witcher3","fh5","mhwilds","bg3","palworld","ghost","spiderman","cs2","dota2","minecraft-bedrock","rocketleague","overwatch2","diablo4","re4-remake","helldivers2","f125","thefinals","alanwake2","tlou2","stalker2","spacemarine2","kcd2"];
const EVENTS = ['page_view','test_start','test_submit','test_complete','test_invalid','test_error','affiliate_click'];
const SOURCES = ['instagram','facebook','youtube','tiktok','meta','outros'];
const MODES = ['um','todos'];
const FPS = ['30','60','120','144','240','360'];
const RES = ['720','1080','1440','2160'];
const MERCHANTS = ['amazon','mercado_livre','kabum'];
const KEYS = ['event','source','mode','game','fps','resolution','merchant'];
const COLS = ['dia','total_eventos',...EVENTS,...SOURCES.map(s=>'origem:'+s),...GAMES.map(g=>'jogo:'+g),...FPS.map(f=>'fps:'+f),...RES.map(r=>'res:'+r),...MODES.map(m=>'modo:'+m),...MERCHANTS.map(m=>'loja:'+m)];
const TZ = 'America/Sao_Paulo';
const DAILY_CAP = 20000; // limite de proteção; não identifica origem do tráfego
function validar(p) {
  if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).some(k=>!KEYS.includes(k)))return null;
  if(!EVENTS.includes(p.event)||!SOURCES.includes(p.source))return null;
  const result={event:p.event,source:p.source};
  const test=['test_submit','test_complete','test_invalid','test_error'].includes(p.event);
  if(p.mode!==undefined){if(!test||!MODES.includes(p.mode))return null;result.mode=p.mode;}
  if(p.game!==undefined){if(!test||p.mode!=='um'||!GAMES.includes(p.game))return null;result.game=p.game;}
  if(p.fps!==undefined){if(!test||!FPS.includes(p.fps))return null;result.fps=p.fps;}
  if(p.resolution!==undefined){if(!test||!RES.includes(p.resolution))return null;result.resolution=p.resolution;}
  if(p.merchant!==undefined){if(p.event!=='affiliate_click'||!MERCHANTS.includes(p.merchant))return null;result.merchant=p.merchant;}
  if(p.event==='affiliate_click'&&!result.merchant)return null;
  return result;
}
function incrementar(row,p) {
  const next=row.slice();
  function inc(k){const i=COLS.indexOf(k);if(i>=0)next[i]=(Number(next[i])||0)+1;}
  if((Number(next[1])||0)>=DAILY_CAP)return null;
  inc('total_eventos');inc(p.event);
  if(p.event==='page_view')inc('origem:'+p.source);
  if(p.event==='test_complete'){
    if(p.game)inc('jogo:'+p.game);
    if(p.fps)inc('fps:'+p.fps);
    if(p.resolution)inc('res:'+p.resolution);
    if(p.mode)inc('modo:'+p.mode);
  }
  if(p.merchant)inc('loja:'+p.merchant);
  return next;
}
function resposta(ok){return ContentService.createTextOutput(JSON.stringify({ok:!!ok})).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return resposta(false);}
function doPost(e){
  let p;
  try{const raw=e&&e.postData&&e.postData.contents;if(typeof raw!=='string'||raw.length>600)return resposta(false);p=validar(JSON.parse(raw));if(!p)return resposta(false);}catch(_){return resposta(false);}
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(1000))return resposta(false);
  try{
    const id=PropertiesService.getScriptProperties().getProperty('METRICS_SHEET_ID');
    if(!id)return resposta(false);
    const book=SpreadsheetApp.openById(id);
    let sheet=book.getSheetByName('Totais diarios');
    if(!sheet){sheet=book.insertSheet('Totais diarios');if(sheet.getMaxColumns()<COLS.length)sheet.insertColumnsAfter(sheet.getMaxColumns(),COLS.length-sheet.getMaxColumns());sheet.getRange(1,1,1,COLS.length).setValues([COLS]);sheet.setFrozenRows(1);sheet.getRange('A:A').setNumberFormat('@');}
    // Nunca sobrescreve uma planilha com esquema divergente.
    const header=sheet.getRange(1,1,1,COLS.length).getValues()[0];
    if(header.join('|')!==COLS.join('|'))return resposta(false);
    const day=Utilities.formatDate(new Date(),TZ,'yyyy-MM-dd');
    const last=sheet.getLastRow();
    const days=last>1?sheet.getRange(2,1,last-1,1).getDisplayValues().map(r=>r[0]):[];
    const ix=days.indexOf(day), line=ix>=0?ix+2:last+1;
    const row=ix>=0?sheet.getRange(line,1,1,COLS.length).getValues()[0]:[day,...Array(COLS.length-1).fill(0)];
    const next=incrementar(row,p);if(!next)return resposta(false);
    if(sheet.getMaxRows()<line)sheet.insertRowsAfter(sheet.getMaxRows(),line-sheet.getMaxRows());
    sheet.getRange(line,1,1,COLS.length).setValues([next]);SpreadsheetApp.flush();
    return resposta(true);
  }catch(_){return resposta(false);}finally{lock.releaseLock();}
}