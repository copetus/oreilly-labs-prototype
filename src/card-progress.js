export function cardProgress(value){
  if(!Number.isFinite(value))return '';
  const progress=Math.max(0,Math.min(100,value));
  return `<div class="catalog-card-progress" role="progressbar" aria-label="Content progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div><span class="catalog-card-progress-label">${progress}% complete</span>`;
}
