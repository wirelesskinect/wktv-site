// Homepage package and flexible-term selectors. Prices mirror src/lib/plans.ts;
// checkout always recomputes the actual price from the canonical plan ID.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var term = $('flex-term');
  if (term) {
    var terms = {'monthly-1': [1,30,'Monthly'], 'months-3': [3,80,'3 Months'], 'months-6': [6,150,'6 Months']};
    var updateTerm = function () {
      var p = terms[term.value];
      if (!p) return;
      $('flex-price').textContent = '$' + p[1] + (p[0] === 1 ? '/month' : ' / ' + p[0] + ' months');
      $('flex-equivalent').textContent = 'Equivalent to $' + (p[1]/p[0]).toFixed(2) + '/month';
      $('flex-save').hidden = p[0] === 1;
      $('flex-save').textContent = 'Save $' + (30*p[0]-p[1]) + ' compared to monthly payments';
      var button = $('flex-choose');
      button.dataset.plan = p[2] + ' — 1 connection';
      button.dataset.price = '$' + p[1] + ' / ' + (p[0] === 1 ? 'month' : p[0] + ' months');
      button.dataset.planId = term.value;
      button.textContent = p[0] === 1 ? 'Choose monthly ↗' : 'Choose ' + p[0] + '-month plan ↗';
    };
    term.addEventListener('change', updateTerm);
    updateTerm();
  }
  var form = $('box-builder');
  if (!form) return;
  var annual = form.dataset.annual.split(',').map(Number);
  var plural = function (n) { return n + ' connection' + (n > 1 ? 's' : ''); };
  function update() {
    var model = $('box-model').value, screens = $('box-screens');
    var n = Number(screens.value) || 1;
    var name = model === 'pro' ? 'ONN 4K Pro' : 'ONN 4K Plus';
    var fee = Number(model === 'pro' ? form.dataset.proFee : form.dataset.plusFee);
    var extraPlus = Number($('extra-plus').value) || 0;
    var extraPro = Number($('extra-pro').value) || 0;
    var plusCost = extraPlus * Number(form.dataset.extraPlus);
    var proCost = extraPro * Number(form.dataset.extraPro);
    Array.from(screens.options).forEach(function (o) { o.textContent = plural(Number(o.value)) + ' — $' + (annual[Number(o.value)-1]+fee); });
    var base = annual[n-1] + fee, total = base + plusCost + proCost;
    $('box-sum-box').textContent = name + ' · Annual package';
    $('box-sum-fee').textContent = '$' + base;
    $('box-sum-plan').textContent = plural(n) + ' · 12 months';
    $('box-extra-plus-row').hidden = !extraPlus;
    $('box-extra-plus-label').textContent = 'Extra ONN 4K Plus × ' + extraPlus;
    $('box-extra-plus-total').textContent = '$' + plusCost;
    $('box-extra-pro-row').hidden = !extraPro;
    $('box-extra-pro-label').textContent = 'Extra ONN 4K Pro × ' + extraPro;
    $('box-extra-pro-total').textContent = '$' + proCost;
    $('box-sum-total').textContent = '$' + total;
    var id = 'box-' + model + '-annual-' + n + (extraPlus || extraPro ? '-x' + extraPlus + '-' + extraPro : '');
    $('box-order').href = '/pay?plan=' + id;
    $('box-order').textContent = 'Order my box · $' + total + ' ↗';
  }
  form.addEventListener('change', update);
  update();
})();
