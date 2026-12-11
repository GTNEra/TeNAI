const form = document.getElementById('inputs');
const money = new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'});
function update() {
  const net = document.getElementById('net');
  const detail = document.getElementById('detail');
  const notice = document.getElementById('notice');
  detail.replaceChildren();
  if (!form.checkValidity()) {
    net.textContent='—';
    notice.textContent='Enter a non-negative number for each cost or time and a positive whole number of results.';
    return;
  }
  const value = id => document.getElementById(id).valueAsNumber;
  const baseline = value('solo') * value('rate') / 60;
  const joint = (value('joint') + value('review')) * value('rate') / 60 + value('ai');
  const saving = baseline - joint;
  const setup = value('setup');
  net.textContent = money.format(saving * value('volume') - setup);
  const rows = [
    ['Human-only cost per result',money.format(baseline)],
    ['Joint cost per result before setup',money.format(joint)],
    ['Savings per result before setup',money.format(saving)],
    ['Results to recover setup',setup === 0 ? 'No setup cost' : saving > 0 ? String(Math.ceil(setup / saving)) : 'No break-even']
  ];
  for (const [label, amount] of rows) {
    const row=document.createElement('div'), term=document.createElement('dt'), data=document.createElement('dd');
    term.textContent=label;data.textContent=amount;row.append(term,data);detail.append(row);
  }
  notice.textContent='';
}
form.addEventListener('input',update);
form.addEventListener('reset',()=>requestAnimationFrame(update));
update();
