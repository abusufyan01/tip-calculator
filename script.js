let number = document.querySelector('.num');
    let tip    = document.querySelector('.tipper');
    let person = document.querySelector('.per');

    let resetBtn = document.querySelector('.reset-btn');
    let presets  = document.querySelectorAll('.preset');

    let billError   = document.getElementById('bill-error');
    let tipError    = document.getElementById('tip-error');
    let personError = document.getElementById('person-error');

    let emptyMsg = document.getElementById('empty-msg');
    let rowOne   = document.querySelector('.one');
    let rowTwo   = document.querySelector('.two');
    let rowThree = document.querySelector('.three');
    let valTip   = document.getElementById('val-tip');
    let valTotal = document.getElementById('val-total');
    let valPer   = document.getElementById('val-per');

    // ---- preset buttons ----
    presets.forEach(function(btn) {
      btn.addEventListener('click', function() {
        tip.value = btn.getAttribute('data-val');
        presets.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        calTip();
      });
    });

    // sync preset highlight when typing custom tip
    tip.addEventListener('input', function() {
      presets.forEach(function(b) {
        if (b.getAttribute('data-val') == tip.value) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
      calTip();
    });

    // live update
    number.addEventListener('input', calTip);
    person.addEventListener('input', calTip);

    // ---- validation helpers ----
    function showError(el, input, show) {
      if (show) {
        el.classList.add('show');
        input.classList.add('invalid');
      } else {
        el.classList.remove('show');
        input.classList.remove('invalid');
      }
    }

    function isValidBill() {
      let val = parseFloat(number.value);
      return number.value !== '' && !isNaN(val) && val > 0;
    }

    function isValidTip() {
      let val = parseFloat(tip.value);
      return tip.value !== '' && !isNaN(val) && val >= 0 && val <= 100;
    }

    function isValidPerson() {
      let val = parseFloat(person.value);
      return person.value !== '' && !isNaN(val) && val >= 1 && Number.isInteger(val);
    }

    // ---- main calculate function ----
    function calTip() {
      let validBill   = isValidBill();
      let validTip    = isValidTip();
      let validPerson = isValidPerson();

      // show errors only if user has typed in that field
      if (number.value !== '') showError(billError, number, !validBill);
      else showError(billError, number, false);

      if (tip.value !== '') showError(tipError, tip, !validTip);
      else showError(tipError, tip, false);

      if (person.value !== '') showError(personError, person, !validPerson);
      else showError(personError, person, false);

      // hide results if anything is wrong or empty
      if (!validBill || !validTip || !validPerson) {
        emptyMsg.style.display = 'block';
        rowOne.style.display   = 'none';
        rowTwo.style.display   = 'none';
        rowThree.style.display = 'none';
        return;
      }

      let amount      = parseFloat(number.value);
      let tipPercent  = parseFloat(tip.value);
      let personCount = parseInt(person.value);

      let totalTip    = amount * tipPercent / 100;
      let totalAmount = amount + totalTip;

      // rounding: ceil per person to nearest paisa, last person pays remainder
      let perPersonCeiled = Math.ceil((totalAmount / personCount) * 100) / 100;
      let lastPersonPays  = Math.round((totalAmount - perPersonCeiled * (personCount - 1)) * 100) / 100;

      // show results
      emptyMsg.style.display = 'none';
      rowOne.style.display   = 'block';
      rowTwo.style.display   = 'block';
      rowThree.style.display = 'block';

      valTip.textContent   = 'Rs ' + totalTip.toFixed(2);
      valTotal.textContent = 'Rs ' + totalAmount.toFixed(2);

      if (personCount === 1) {
        valPer.textContent = 'Rs ' + totalAmount.toFixed(2);
      } else {
        valPer.textContent = 'Rs ' + perPersonCeiled.toFixed(2)
          + '  (last person: Rs ' + lastPersonPays.toFixed(2) + ')';
      }
    }

    // ---- reset ----
    resetBtn.addEventListener('click', function() {
      number.value = '';
      tip.value    = '';
      person.value = '';

      presets.forEach(function(b) { b.classList.remove('active'); });

      showError(billError, number, false);
      showError(tipError, tip, false);
      showError(personError, person, false);

      emptyMsg.style.display = 'block';
      rowOne.style.display   = 'none';
      rowTwo.style.display   = 'none';
      rowThree.style.display = 'none';
    });