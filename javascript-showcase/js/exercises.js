// ============================================================
// Navigation Logic
// ============================================================
(function() {
	var navLinks = document.querySelectorAll('.nav-link');
	var sections = document.querySelectorAll('.exercise-section');
	var hamburger = document.getElementById('hamburger');
	var sidebar = document.getElementById('sidebar');

	navLinks.forEach(function(link) {
		link.addEventListener('click', function(e) {
			e.preventDefault();
			var target = this.getAttribute('data-target');

			navLinks.forEach(function(l) { l.classList.remove('active'); });
			this.classList.add('active');

			sections.forEach(function(s) { s.classList.remove('active'); });
			document.getElementById(target).classList.add('active');

			// Close mobile menu
			if (sidebar.classList.contains('open')) {
				sidebar.classList.remove('open');
			}
		}.bind(link));
	});

	hamburger.addEventListener('click', function() {
		sidebar.classList.toggle('open');
	});
})();

// ============================================================
// Helper: Show/hide error message
// ============================================================
function showError(id, msg) {
	var el = document.getElementById(id);
	el.textContent = msg;
	el.style.display = 'block';
}

function hideError(id) {
	var el = document.getElementById(id);
	el.textContent = '';
	el.style.display = 'none';
}

// ============================================================
// TP4 EXERCISE 1: Even Validation & Operations
// ============================================================
function tp4ex1Run() {
	hideError('tp4ex1-error');
	var numero = Number(document.getElementById('tp4ex1-num1').value);
	var segnum = Number(document.getElementById('tp4ex1-num2').value);

	// Validate numeric
	if (isNaN(numero) || isNaN(segnum) || document.getElementById('tp4ex1-num1').value === '' || document.getElementById('tp4ex1-num2').value === '') {
		showError('tp4ex1-error', 'Please enter valid numbers in both fields.');
		document.getElementById('tp4ex1-results').style.display = 'none';
		return;
	}

	var resultValue, resultDesc;

	if ((numero % 2) == 0) {
		// Even - square the second number
		segnum = Math.pow(segnum, 2);
		resultValue = segnum;
		resultDesc = "The first number is even, so the second number was squared.";
	} else {
		// Odd - multiply both
		numero = numero * segnum;
		resultValue = numero;
		resultDesc = "The first number is odd, so both numbers were multiplied.";
	}

	document.getElementById('tp4ex1-result-value').innerHTML = '<strong>' + resultValue + '</strong>';
	document.getElementById('tp4ex1-result-desc').textContent = resultDesc;
	document.getElementById('tp4ex1-results').style.display = 'block';
}

function tp4ex1Reset() {
	document.getElementById('tp4ex1-num1').value = '';
	document.getElementById('tp4ex1-num2').value = '';
	document.getElementById('tp4ex1-results').style.display = 'none';
	hideError('tp4ex1-error');
}

// ============================================================
// TP4 EXERCISE 2: Calorie Counter
// ============================================================
var tp4ex2Data = {};

function tp4ex2Run() {
	hideError('tp4ex2-error');
	var cal1 = Number(document.getElementById('tp4ex2-cal1').value);
	var cal2 = Number(document.getElementById('tp4ex2-cal2').value);
	var cal3 = Number(document.getElementById('tp4ex2-cal3').value);

	if (document.getElementById('tp4ex2-cal1').value === '' || document.getElementById('tp4ex2-cal2').value === '' || document.getElementById('tp4ex2-cal3').value === '') {
		showError('tp4ex2-error', 'Please enter calorie values for all three foods.');
		document.getElementById('tp4ex2-results').style.display = 'none';
		return;
	}

	if (cal1 < 1 || cal2 < 1 || cal3 < 1) {
		showError('tp4ex2-error', 'ERROR: All calorie values must be greater than 0. Please try again.');
		document.getElementById('tp4ex2-results').style.display = 'none';
		return;
	}

	document.getElementById('tp4ex2-show1').textContent = cal1;
	document.getElementById('tp4ex2-show2').textContent = cal2;
	document.getElementById('tp4ex2-show3').textContent = cal3;

	var min = Math.min(cal1, cal2, cal3);
	var max = Math.max(cal1, cal2, cal3);

	var maxcal, mincal;

	switch (max) {
		case cal1: maxcal = "img/cupcake.png"; break;
		case cal2: maxcal = "img/cheesecake.png"; break;
		case cal3: maxcal = "img/icecream.png"; break;
	}

	switch (min) {
		case cal1: mincal = "img/cupcake.png"; break;
		case cal2: mincal = "img/cheesecake.png"; break;
		case cal3: mincal = "img/icecream.png"; break;
	}

	tp4ex2Data.maxcal = maxcal;
	tp4ex2Data.mincal = mincal;

	// Hide images until buttons are clicked
	document.getElementById('tp4ex2-maximg-wrap').style.display = 'none';
	document.getElementById('tp4ex2-minimg-wrap').style.display = 'none';
	document.getElementById('tp4ex2-results').style.display = 'block';
}

function tp4ex2ShowMax() {
	if (tp4ex2Data.maxcal) {
		document.getElementById('tp4ex2-maximg').setAttribute('src', tp4ex2Data.maxcal);
		document.getElementById('tp4ex2-maximg-wrap').style.display = 'block';
	}
}

function tp4ex2ShowMin() {
	if (tp4ex2Data.mincal) {
		document.getElementById('tp4ex2-minimg').setAttribute('src', tp4ex2Data.mincal);
		document.getElementById('tp4ex2-minimg-wrap').style.display = 'block';
	}
}

function tp4ex2Reset() {
	document.getElementById('tp4ex2-cal1').value = '';
	document.getElementById('tp4ex2-cal2').value = '';
	document.getElementById('tp4ex2-cal3').value = '';
	document.getElementById('tp4ex2-results').style.display = 'none';
	document.getElementById('tp4ex2-maximg-wrap').style.display = 'none';
	document.getElementById('tp4ex2-minimg-wrap').style.display = 'none';
	hideError('tp4ex2-error');
	tp4ex2Data = {};
}

// ============================================================
// TP4 EXERCISE 3: Random Colors & Desaturation
// ============================================================
var tp4ex3Widths = [0, 0, 0];

function tp4ex3Run() {
	hideError('tp4ex3-error');
	var color1 = document.getElementById('tp4ex3-color1').value.trim();
	var color2 = document.getElementById('tp4ex3-color2').value.trim();
	var color3 = document.getElementById('tp4ex3-color3').value.trim();

	if (!color1 || !color2 || !color3) {
		showError('tp4ex3-error', 'Please enter all three color names.');
		document.getElementById('tp4ex3-results').style.display = 'none';
		return;
	}

	var numrand;
	numrand = Math.floor(Math.random() * 91) + 10;
	tp4ex3Widths[0] = numrand;
	var ancho1 = numrand;

	numrand = Math.floor(Math.random() * 91) + 10;
	tp4ex3Widths[1] = numrand;
	var ancho2 = numrand;

	numrand = Math.floor(Math.random() * 91) + 10;
	tp4ex3Widths[2] = numrand;
	var ancho3 = numrand;

	document.getElementById('tp4ex3-bar1').style.width = ancho1 + '%';
	document.getElementById('tp4ex3-bar1').style.backgroundColor = color1;
	document.getElementById('tp4ex3-label1').textContent = ancho1 + '%';

	document.getElementById('tp4ex3-bar2').style.width = ancho2 + '%';
	document.getElementById('tp4ex3-bar2').style.backgroundColor = color2;
	document.getElementById('tp4ex3-label2').textContent = ancho2 + '%';

	document.getElementById('tp4ex3-bar3').style.width = ancho3 + '%';
	document.getElementById('tp4ex3-bar3').style.backgroundColor = color3;
	document.getElementById('tp4ex3-label3').textContent = ancho3 + '%';

	document.getElementById('tp4ex3-results').style.display = 'block';
}

function tp4ex3Desat(n) {
	var barId = 'tp4ex3-bar' + n;
	var width = tp4ex3Widths[n - 1];
	if (width >= 50) {
		document.getElementById(barId).style.backgroundColor = '#000';
	} else {
		document.getElementById(barId).style.backgroundColor = '#FFF';
	}
}

function tp4ex3Reset() {
	document.getElementById('tp4ex3-color1').value = '';
	document.getElementById('tp4ex3-color2').value = '';
	document.getElementById('tp4ex3-color3').value = '';
	document.getElementById('tp4ex3-results').style.display = 'none';
	hideError('tp4ex3-error');
	tp4ex3Widths = [0, 0, 0];
}

// ============================================================
// TP5 EXERCISE 1: Instagram Followers Calculator
// ============================================================
var tp5ex1Users = [];

function tp5ex1Add() {
	hideError('tp5ex1-error');
	var username = document.getElementById('tp5ex1-username').value.trim();
	var followers = Number(document.getElementById('tp5ex1-followers').value);

	if (!username) {
		showError('tp5ex1-error', 'Please enter a username.');
		return;
	}
	if (document.getElementById('tp5ex1-followers').value === '' || followers <= 0 || isNaN(followers)) {
		showError('tp5ex1-error', 'Please enter a positive number for followers.');
		return;
	}

	tp5ex1Users.push({ username: username, followers: followers });

	// Update displayed list
	var ul = document.getElementById('tp5ex1-userlist');
	var li = document.createElement('li');
	li.textContent = username + ' — ' + followers + ' followers';
	ul.appendChild(li);
	document.getElementById('tp5ex1-list').style.display = 'block';

	// Clear inputs
	document.getElementById('tp5ex1-username').value = '';
	document.getElementById('tp5ex1-followers').value = '';
	document.getElementById('tp5ex1-username').focus();
}

function tp5ex1Calculate() {
	hideError('tp5ex1-error');

	if (tp5ex1Users.length === 0) {
		showError('tp5ex1-error', 'No users were entered. Please add at least one user.');
		return;
	}

	// Original logic preserved: use flag pattern to initialize, then compare
	var minfollow, maxfollow, minuser, maxuser, difference;
	var flag = true;

	for (var i = 0; i < tp5ex1Users.length; i++) {
		var username = tp5ex1Users[i].username;
		var followers = tp5ex1Users[i].followers;

		if (flag) {
			maxfollow = username;
			minfollow = username;
			maxuser = followers;
			minuser = followers;
			flag = false;
		}

		if (followers > maxuser) {
			maxuser = followers;
			maxuser = Number(maxuser);
			maxfollow = username;
		}

		if (followers < minuser) {
			minuser = followers;
			minuser = Number(minuser);
			minfollow = username;
		}
	}

	difference = (maxuser - minuser + 1);
	document.getElementById('tp5ex1-maxuser').textContent = maxfollow;
	document.getElementById('tp5ex1-maxfollow').textContent = maxuser;
	document.getElementById('tp5ex1-minuser').textContent = minfollow;
	document.getElementById('tp5ex1-minfollow').textContent = minuser;

	// Store difference for click handler
	tp5ex1Data = { difference: difference };
	document.getElementById('tp5ex1-difference').textContent = 'Click here to calculate the follower increase needed to surpass the top user!';
	document.getElementById('tp5ex1-results').style.display = 'block';
}

var tp5ex1Data = {};

function tp5ex1ShowDiff() {
	if (tp5ex1Data.difference !== undefined) {
		document.getElementById('tp5ex1-difference').textContent = 'Must add: ' + tp5ex1Data.difference + ' followers';
	}
}

function tp5ex1Reset() {
	tp5ex1Users = [];
	tp5ex1Data = {};
	document.getElementById('tp5ex1-username').value = '';
	document.getElementById('tp5ex1-followers').value = '';
	document.getElementById('tp5ex1-userlist').innerHTML = '';
	document.getElementById('tp5ex1-list').style.display = 'none';
	document.getElementById('tp5ex1-results').style.display = 'none';
	hideError('tp5ex1-error');
}

// ============================================================
// TP5 EXERCISE 2: Shopping Percentages
// ============================================================
function tp5ex2Generate() {
	hideError('tp5ex2-error');
	var totalclientes = Number(document.getElementById('tp5ex2-count').value);

	if (document.getElementById('tp5ex2-count').value === '' || totalclientes <= 0 || Number.isInteger(totalclientes) == false || isNaN(totalclientes) == true) {
		showError('tp5ex2-error', 'Please enter a whole number greater than zero for the customer count.');
		return;
	}

	// Generate input fields dynamically
	var container = document.getElementById('tp5ex2-fields');
	container.innerHTML = '';

	for (var i = 1; i <= totalclientes; i++) {
		var div = document.createElement('div');
		div.className = 'dynamic-input';

		var label = document.createElement('label');
		label.textContent = 'Customer ' + i + ':';
		label.setAttribute('for', 'tp5ex2-money-' + i);

		var input = document.createElement('input');
		input.type = 'number';
		input.id = 'tp5ex2-money-' + i;
		input.placeholder = '$ spent';
		input.min = '0';

		div.appendChild(label);
		div.appendChild(input);
		container.appendChild(div);
	}

	document.getElementById('tp5ex2-inputs').style.display = 'block';
	document.getElementById('tp5ex2-results').style.display = 'none';
	document.getElementById('tp5ex2-genbtn').disabled = true;
	document.getElementById('tp5ex2-count').disabled = true;
}

function tp5ex2Calculate() {
	hideError('tp5ex2-error');
	var totalclientes = Number(document.getElementById('tp5ex2-count').value);
	var acumulador = 0;
	var range1 = 0;
	var range2 = 0;
	var range3 = 0;

	for (var i = 1; i <= totalclientes; i++) {
		var moneyInput = document.getElementById('tp5ex2-money-' + i);
		var money = Number(moneyInput.value);

		if (moneyInput.value === '' || money < 0 || isNaN(money) == true) {
			showError('tp5ex2-error', 'Please enter a valid amount (0 or greater) for Customer ' + i + '.');
			return;
		}

		// Original range logic preserved exactly
		if (money >= 1 && money <= 100) {
			range1 = range1 + 1;
		}
		if (money >= 101 && money <= 500) {
			range2 = range2 + 1;
		}
		if (money > 500) {
			range3 = range3 + 1;
		}

		acumulador = money + acumulador;
	}

	var average = acumulador / totalclientes;
	average = average.toFixed(2);
	acumulador = acumulador.toFixed(2);

	var porc1 = range1 / totalclientes;
	porc1 = porc1 * 100;
	porc1 = porc1.toFixed(0);

	var porc2 = range2 / totalclientes;
	porc2 = porc2 * 100;
	porc2 = porc2.toFixed(0);

	var porc3 = range3 / totalclientes;
	porc3 = porc3 * 100;
	porc3 = porc3.toFixed(0);

	document.getElementById('tp5ex2-total').textContent = acumulador;
	document.getElementById('tp5ex2-average').textContent = average;
	document.getElementById('tp5ex2-porcent1').textContent = porc1;
	document.getElementById('tp5ex2-porcent2').textContent = porc2;
	document.getElementById('tp5ex2-porcent3').textContent = porc3;
	document.getElementById('tp5ex2-results').style.display = 'block';
}

function tp5ex2Reset() {
	document.getElementById('tp5ex2-count').value = '';
	document.getElementById('tp5ex2-count').disabled = false;
	document.getElementById('tp5ex2-genbtn').disabled = false;
	document.getElementById('tp5ex2-fields').innerHTML = '';
	document.getElementById('tp5ex2-inputs').style.display = 'none';
	document.getElementById('tp5ex2-results').style.display = 'none';
	hideError('tp5ex2-error');
}

// ============================================================
// TP5 EXERCISE 3: Dice Roll Game
// ============================================================
function tp5ex3Roll() {
	hideError('tp5ex3-error');
	var numusuario = Number(document.getElementById('tp5ex3-guess').value);

	if (document.getElementById('tp5ex3-guess').value === '' || numusuario < 1 || numusuario > 6 || Number.isInteger(numusuario) == false || isNaN(numusuario) == true) {
		showError('tp5ex3-error', 'Please enter a whole number between 1 and 6.');
		return;
	}

	var resultado;
	var dado;
	var tirada = "";

	// Original logic: roll 5 dice with switch
	for (var i = 0; i < 5; i++) {
		resultado = 1 + Math.floor(Math.random() * 6);

		if (resultado == numusuario) {
			switch (resultado) {
				case 1: dado = "<div style='border:3px solid #ff0000;'><img src='img/dado01.png' alt='Dado resultante.'></div>"; break;
				case 2: dado = "<div style='border:3px solid #ff0000;'><img src='img/dado02.png' alt='Dado resultante.'></div>"; break;
				case 3: dado = "<div style='border:3px solid #ff0000;'><img src='img/dado03.png' alt='Dado resultante.'></div>"; break;
				case 4: dado = "<div style='border:3px solid #ff0000;'><img src='img/dado04.png' alt='Dado resultante.'></div>"; break;
				case 5: dado = "<div style='border:3px solid #ff0000;'><img src='img/dado05.png' alt='Dado resultante.'></div>"; break;
				case 6: dado = "<div style='border:3px solid #ff0000;'><img src='img/dado06.png' alt='Dado resultante.'></div>"; break;
				default: dado = "?";
			}
		} else {
			switch (resultado) {
				case 1: dado = "<div style='border:3px solid #444;'><img src='img/dado01.png' alt='Dado resultante.'></div>"; break;
				case 2: dado = "<div style='border:3px solid #444;'><img src='img/dado02.png' alt='Dado resultante.'></div>"; break;
				case 3: dado = "<div style='border:3px solid #444;'><img src='img/dado03.png' alt='Dado resultante.'></div>"; break;
				case 4: dado = "<div style='border:3px solid #444;'><img src='img/dado04.png' alt='Dado resultante.'></div>"; break;
				case 5: dado = "<div style='border:3px solid #444;'><img src='img/dado05.png' alt='Dado resultante.'></div>"; break;
				case 6: dado = "<div style='border:3px solid #444;'><img src='img/dado06.png' alt='Dado resultante.'></div>"; break;
				default: dado = "?";
			}
		}
		tirada = tirada + dado;
	}

	document.getElementById('tp5ex3-dice').innerHTML = tirada;
	document.getElementById('tp5ex3-results').style.display = 'block';
}

function tp5ex3Reset() {
	document.getElementById('tp5ex3-guess').value = '';
	document.getElementById('tp5ex3-dice').innerHTML = '';
	document.getElementById('tp5ex3-results').style.display = 'none';
	hideError('tp5ex3-error');
}

// ============================================================
// TP6 EXERCISE 1: Multiples of 5
// ============================================================
// Original functions preserved
function tp6ex1CheckFive(x) {
	if (x % 5 === 0) {
		return true;
	} else {
		return false;
	}
}

function tp6ex1ValidNum(y) {
	if (isNaN(y) || y <= 0) {
		return false;
	} else {
		if ((y % 1) === 0) {
			return true;
		} else {
			return false;
		}
	}
}

function tp6ex1Run() {
	hideError('tp6ex1-error');
	var val1 = document.getElementById('tp6ex1-num1').value;
	var val2 = document.getElementById('tp6ex1-num2').value;
	var val3 = document.getElementById('tp6ex1-num3').value;

	if (val1 === '' || val2 === '' || val3 === '') {
		showError('tp6ex1-error', 'Please enter all three numbers.');
		document.getElementById('tp6ex1-results').style.display = 'none';
		return;
	}

	var nums = [Number(val1), Number(val2), Number(val3)];

	for (var i = 0; i < 3; i++) {
		if (tp6ex1ValidNum(nums[i]) == false) {
			showError('tp6ex1-error', 'Please enter positive integers only. Check number ' + (i + 1) + '.');
			document.getElementById('tp6ex1-results').style.display = 'none';
			return;
		}
	}

	// Original counting logic preserved
	var simul = 0;
	var nomul = 0;

	for (var i = 0; i < 3; i++) {
		if (tp6ex1CheckFive(nums[i])) {
			simul++;
		} else {
			nomul++;
		}
	}

	document.getElementById('tp6ex1-yes').textContent = simul;
	document.getElementById('tp6ex1-no').textContent = nomul;
	document.getElementById('tp6ex1-results').style.display = 'block';
}

function tp6ex1Reset() {
	document.getElementById('tp6ex1-num1').value = '';
	document.getElementById('tp6ex1-num2').value = '';
	document.getElementById('tp6ex1-num3').value = '';
	document.getElementById('tp6ex1-results').style.display = 'none';
	hideError('tp6ex1-error');
}

// ============================================================
// TP6 EXERCISE 2: Subtract Smaller from Larger
// ============================================================
// Original functions preserved
function tp6ex2Comparacion(x, y) {
	if (x === y) {
		return ("No calculation was performed because " + x + " is equal to " + y + ".");
	} else if (x > y) {
		return ("The calculation was: " + x + " minus " + y + " and the result is: " + (x - y));
	} else if (y > x) {
		return ("The calculation was: " + y + " minus " + x + " and the result is: " + (y - x));
	}
}

function tp6ex2ValidNum(b) {
	if (isNaN(b) || b <= 0) {
		return false;
	} else {
		if ((b % 1) === 0) {
			return true;
		} else {
			return false;
		}
	}
}

function tp6ex2Run() {
	hideError('tp6ex2-error');
	var val1 = document.getElementById('tp6ex2-num1').value;
	var val2 = document.getElementById('tp6ex2-num2').value;

	if (val1 === '' || val2 === '') {
		showError('tp6ex2-error', 'Please enter both numbers.');
		return;
	}

	var x = Number(val1);
	var y = Number(val2);

	if (tp6ex2ValidNum(x) == false) {
		showError('tp6ex2-error', 'Please enter a positive integer for the first number.');
		return;
	}
	if (tp6ex2ValidNum(y) == false) {
		showError('tp6ex2-error', 'Please enter a positive integer for the second number.');
		return;
	}

	var result = tp6ex2Comparacion(x, y);
	document.getElementById('tp6ex2-result').textContent = result;

	// Add to history
	var li = document.createElement('li');
	li.textContent = result;
	document.getElementById('tp6ex2-histlist').appendChild(li);

	document.getElementById('tp6ex2-results').style.display = 'block';

	// Clear inputs for next calculation
	document.getElementById('tp6ex2-num1').value = '';
	document.getElementById('tp6ex2-num2').value = '';
	document.getElementById('tp6ex2-num1').focus();
}

function tp6ex2Reset() {
	document.getElementById('tp6ex2-num1').value = '';
	document.getElementById('tp6ex2-num2').value = '';
	document.getElementById('tp6ex2-result').textContent = '';
	document.getElementById('tp6ex2-histlist').innerHTML = '';
	document.getElementById('tp6ex2-results').style.display = 'none';
	hideError('tp6ex2-error');
}

// ============================================================
// TP6 EXERCISE 3: Draw Triangle Pattern
// ============================================================
// Original function preserved — now outputs to DOM instead of document.write
function tp6ex3EscribirCaracter(x, y) {
	var output = '';
	for (var i = 0; i < y; i++) {
		for (var a = 0; a <= i; a++) {
			output += x;
		}
		output += '\n';
	}
	return output;
}

function tp6ex3ValidNum(b) {
	if (isNaN(b) || b <= 0) {
		return false;
	} else {
		if ((b % 1) === 0) {
			return true;
		} else {
			return false;
		}
	}
}

function tp6ex3Run() {
	hideError('tp6ex3-error');
	var letra = document.getElementById('tp6ex3-char').value;
	var cantidad = Number(document.getElementById('tp6ex3-rows').value);

	if (!letra) {
		showError('tp6ex3-error', 'Please enter a character to repeat.');
		document.getElementById('tp6ex3-results').style.display = 'none';
		return;
	}

	if (document.getElementById('tp6ex3-rows').value === '' || tp6ex3ValidNum(cantidad) == false) {
		showError('tp6ex3-error', 'Please enter a positive integer for the number of rows.');
		document.getElementById('tp6ex3-results').style.display = 'none';
		return;
	}

	var pattern = tp6ex3EscribirCaracter(letra, cantidad);
	document.getElementById('tp6ex3-output').textContent = pattern;
	document.getElementById('tp6ex3-results').style.display = 'block';
}

function tp6ex3Reset() {
	document.getElementById('tp6ex3-char').value = '';
	document.getElementById('tp6ex3-rows').value = '';
	document.getElementById('tp6ex3-output').textContent = '';
	document.getElementById('tp6ex3-results').style.display = 'none';
	hideError('tp6ex3-error');
}

// ============================================================
// TP7 EXERCISE 1: Find Maximum in Array
// ============================================================
var tp7ex1Numeros = [];

function tp7ex1Add() {
	hideError('tp7ex1-error');

	if (tp7ex1Numeros.length >= 10) {
		showError('tp7ex1-error', 'You have already added 10 pairs. Click "Find Maximum" to see the result.');
		return;
	}

	var num1 = Number(document.getElementById('tp7ex1-num1').value);
	var num2 = Number(document.getElementById('tp7ex1-num2').value);

	if (document.getElementById('tp7ex1-num1').value === '' || document.getElementById('tp7ex1-num2').value === '' || isNaN(num1) || isNaN(num2)) {
		showError('tp7ex1-error', 'Please enter two valid numbers.');
		return;
	}

	// Original logic: numbers must be different
	if (num1 == num2) {
		showError('tp7ex1-error', 'The numbers must be different!');
		return;
	}

	// Original logic: push the larger
	if (num1 > num2) {
		tp7ex1Numeros.push(num1);
	} else {
		tp7ex1Numeros.push(num2);
	}

	// Update list display
	var ul = document.getElementById('tp7ex1-pairlist');
	var li = document.createElement('li');
	var kept = (num1 > num2) ? num1 : num2;
	li.textContent = 'Pair ' + tp7ex1Numeros.length + ': (' + num1 + ', ' + num2 + ') → kept ' + kept;
	ul.appendChild(li);
	document.getElementById('tp7ex1-list').style.display = 'block';

	// Update counter
	document.getElementById('tp7ex1-count').textContent = tp7ex1Numeros.length;

	// Enable find button at 10
	if (tp7ex1Numeros.length >= 10) {
		document.getElementById('tp7ex1-findbtn').disabled = false;
		document.getElementById('tp7ex1-addbtn').disabled = true;
	}

	// Clear inputs
	document.getElementById('tp7ex1-num1').value = '';
	document.getElementById('tp7ex1-num2').value = '';
	document.getElementById('tp7ex1-num1').focus();
}

function tp7ex1Find() {
	hideError('tp7ex1-error');

	if (tp7ex1Numeros.length === 0) {
		showError('tp7ex1-error', 'No pairs have been added yet.');
		return;
	}

	// Original logic: find max
	var mayor = 0;
	var largo = tp7ex1Numeros.length;
	for (var i = 0; i < largo; i++) {
		if (tp7ex1Numeros[i] > mayor) {
			mayor = tp7ex1Numeros[i];
		}
	}

	document.getElementById('tp7ex1-max').textContent = mayor;

	// Original logic: display array detail
	var texto = "";
	for (var i = 0; i < largo; i++) {
		texto += "Index [" + i + "] contains value '" + tp7ex1Numeros[i] + "'<br/>";
	}

	document.getElementById('tp7ex1-detail').innerHTML = texto;
	document.getElementById('tp7ex1-results').style.display = 'block';
}

function tp7ex1Reset() {
	tp7ex1Numeros = [];
	document.getElementById('tp7ex1-num1').value = '';
	document.getElementById('tp7ex1-num2').value = '';
	document.getElementById('tp7ex1-pairlist').innerHTML = '';
	document.getElementById('tp7ex1-list').style.display = 'none';
	document.getElementById('tp7ex1-results').style.display = 'none';
	document.getElementById('tp7ex1-count').textContent = '0';
	document.getElementById('tp7ex1-findbtn').disabled = true;
	document.getElementById('tp7ex1-addbtn').disabled = false;
	hideError('tp7ex1-error');
}

// ============================================================
// TP7 EXERCISE 2: Quiz Game
// ============================================================
var tp7ex2State = {};

function tp7ex2InitState() {
	// Original arrays preserved exactly
	tp7ex2State = {
		        correcto: ["Nice!!", "Bravo!!!", "Well done, champ!!!", "Fantastic!!!", "You're like He-Man — HEY-IAAA-IEEE-IEEEEE!!!"],
        incorrecto: ["NOPE.", "No... you're gonna make me cry!", "NOOOO!!!", "Come on, you know that answer is wrong. :( ", "NO WAY. THAT'S WRONG!!"],
        preguntas: ["How much is 1 + 1?", "What day in September does spring start in Argentina?", "How many centimeters are in a meter?", "How old was Amy Winehouse when she died?", "How many angles does a square have?", "How many faces does a die have?", "How many days does March have?", "What year was Argentine independence declared?", "How many days are in a leap year?", "How old was Jesus Christ when he died on the cross?"],
        respuestas: [2, 21, 100, 27, 4, 6, 31, 1816, 366, 33],
		currentQ: 0,
		correctas: 0
	};
}

function tp7ex2Start() {
	tp7ex2InitState();
	document.getElementById('tp7ex2-start').style.display = 'none';
	document.getElementById('tp7ex2-results').style.display = 'none';
	document.getElementById('tp7ex2-question').style.display = 'block';
	tp7ex2ShowQuestion();
}

function tp7ex2ShowQuestion() {
	var s = tp7ex2State;
	document.getElementById('tp7ex2-qnum').textContent = (s.currentQ + 1);
	document.getElementById('tp7ex2-qtext').textContent = s.preguntas[s.currentQ];
	document.getElementById('tp7ex2-answer').value = '';
	document.getElementById('tp7ex2-feedback').style.display = 'none';
	document.getElementById('tp7ex2-answer').focus();
}

function tp7ex2Answer() {
	var s = tp7ex2State;
	var answerInput = document.getElementById('tp7ex2-answer');
	var pregunta = Number(answerInput.value);

	if (answerInput.value === '') return;

	// Original logic: random feedback selection
	var cartel = Math.floor((Math.random() * 5));
	var feedback = document.getElementById('tp7ex2-feedback');

	if (pregunta == s.respuestas[s.currentQ]) {
		feedback.textContent = s.correcto[cartel];
		feedback.className = 'quiz-feedback correct';
		s.correctas = s.correctas + 1;
	} else {
		feedback.textContent = s.incorrecto[cartel] + ' (Answer: ' + s.respuestas[s.currentQ] + ')';
		feedback.className = 'quiz-feedback incorrect';
	}
	feedback.style.display = 'block';

	s.currentQ++;

	if (s.currentQ < 10) {
		// Move to next question after a brief pause
		setTimeout(function() {
			tp7ex2ShowQuestion();
		}, 1500);
	} else {
		// Quiz complete
		setTimeout(function() {
			document.getElementById('tp7ex2-question').style.display = 'none';
			document.getElementById('tp7ex2-score').textContent = 'You answered ' + s.correctas + ' out of 10 correctly!';
			document.getElementById('tp7ex2-results').style.display = 'block';
		}, 1500);
	}
}

function tp7ex2Reset() {
	tp7ex2State = {};
	document.getElementById('tp7ex2-start').style.display = 'block';
	document.getElementById('tp7ex2-question').style.display = 'none';
	document.getElementById('tp7ex2-results').style.display = 'none';
}

// ============================================================
// TP7 EXERCISE 3: Array Word Manipulation
// ============================================================
var tp7ex3Listado = [];

function tp7ex3UpdateDisplay() {
	if (tp7ex3Listado.length === 0) {
		document.getElementById('tp7ex3-array').textContent = '[empty]';
	} else {
		document.getElementById('tp7ex3-array').textContent = '[' + tp7ex3Listado.join(', ') + ']';
	}
}

// Original function: agregarPrincipio — now reads from input instead of prompt
function tp7ex3AddStart() {
	hideError('tp7ex3-error');
	var x = document.getElementById('tp7ex3-word').value.trim();
	if (x == null || x == "") {
		showError('tp7ex3-error', 'Please enter a word to add.');
		return;
	}
	tp7ex3Listado.unshift(x);
	console.log("Se agrego " + x + " al principio del array.");
	console.log(tp7ex3Listado);
	document.getElementById('tp7ex3-word').value = '';
	tp7ex3UpdateDisplay();
}

// Original function: agregarFinal
function tp7ex3AddEnd() {
	hideError('tp7ex3-error');
	var x = document.getElementById('tp7ex3-word').value.trim();
	if (x == null || x == "") {
		showError('tp7ex3-error', 'Please enter a word to add.');
		return;
	}
	tp7ex3Listado.push(x);
	console.log("Se agrego " + x + " al final del array.");
	console.log(tp7ex3Listado);
	document.getElementById('tp7ex3-word').value = '';
	tp7ex3UpdateDisplay();
}

// Original function: borrarPrincipio
function tp7ex3RemoveStart() {
	hideError('tp7ex3-error');
	if (tp7ex3Listado.length === 0) {
		showError('tp7ex3-error', 'The array is empty. Nothing to remove.');
		return;
	}
	var deathstart = tp7ex3Listado.shift();
	console.log(tp7ex3Listado);
	tp7ex3UpdateDisplay();
}

// Original function: borrarFinal
function tp7ex3RemoveEnd() {
	hideError('tp7ex3-error');
	if (tp7ex3Listado.length === 0) {
		showError('tp7ex3-error', 'The array is empty. Nothing to remove.');
		return;
	}
	var deathend = tp7ex3Listado.pop();
	console.log(tp7ex3Listado);
	tp7ex3UpdateDisplay();
}

// Original function: alReves
function tp7ex3Reverse() {
	hideError('tp7ex3-error');
	tp7ex3Listado.reverse();
	console.log(tp7ex3Listado);
	tp7ex3UpdateDisplay();
}

// Original function: dibujarLista — reads from input instead of prompt
function tp7ex3Draw() {
	hideError('tp7ex3-error');
	var numero = Number(document.getElementById('tp7ex3-magic').value);

	if (document.getElementById('tp7ex3-magic').value === '' || isNaN(numero) || numero <= 0) {
		showError('tp7ex3-error', 'Please enter a valid magic number (greater than 0).');
		return;
	}

	if (tp7ex3Listado.length === 0) {
		showError('tp7ex3-error', 'The array is empty. Add some words first.');
		return;
	}

	numero = Number(numero);

	// Original logic preserved exactly
	var indice = tp7ex3Listado.length;
	var largo = tp7ex3Listado.length;
	var texto = "<p>";

	for (var i = 0; i < numero; i++) {
		if (indice < (largo - 1)) {
			indice = indice + 1;
		} else {
			indice = 0;
		}
		var variableLinea = i + 1;
		texto = texto + variableLinea + ': el valor del indice [' + indice + '] es ' + tp7ex3Listado[indice] + '<br/>';
	}
	texto = texto + '</p>';

	document.getElementById('tp7ex3-output').innerHTML = texto;
	document.getElementById('tp7ex3-results').style.display = 'block';
}

function tp7ex3Reset() {
	tp7ex3Listado = [];
	document.getElementById('tp7ex3-word').value = '';
	document.getElementById('tp7ex3-magic').value = '';
	document.getElementById('tp7ex3-output').innerHTML = '';
	document.getElementById('tp7ex3-results').style.display = 'none';
	hideError('tp7ex3-error');
	tp7ex3UpdateDisplay();
}

// ============================================================
// MEETING ORGANIZER
// ============================================================
var reunionesValues = [];

// Original function: agregarvalor — reads from input instead of prompt
function reunionesAdd() {
	hideError('reuniones-error');
	var valor = document.getElementById('reuniones-name').value.trim();
	if (valor == null || valor == "") {
		showError('reuniones-error', '¡¡¡No escribiste nada!!! Please enter a name.');
		return;
	}
	reunionesValues.push(valor);
	console.log("El valor de " + valor + " fue agregado al array y el largo del mismo es " + reunionesValues.length + ".");
	document.getElementById('reuniones-name').value = '';
	document.getElementById('reuniones-name').focus();

	// Show a brief confirmation
	var errorEl = document.getElementById('reuniones-error');
	errorEl.textContent = '✓ "' + valor + '" was added to the list. (' + reunionesValues.length + ' total)';
	errorEl.style.display = 'block';
	errorEl.className = 'info-msg success';
}

// Original function: mostrarArray — repurposed to display in DOM
function reunionesShowList() {
	hideError('reuniones-error');
	if (reunionesValues.length === 0) {
		showError('reuniones-error', 'The list is empty. Add some names first.');
		return;
	}

	var display = '';
	reunionesValues.forEach(function(item, index) {
		display += "index [" + index + "]: " + item + " - ";
	});

	document.getElementById('reuniones-listtext').textContent = display;
	document.getElementById('reuniones-list-area').style.display = 'block';
}

// Original function: hayRepetidos — alerts replaced with inline messages
function reunionesCheckDupes() {
	var repetidos = 0;
	var valor1 = document.getElementById('reuniones-comida').value;
	var valor2 = document.getElementById('reuniones-bebida').value;
	var valor3 = document.getElementById('reuniones-entretenimiento').value;

	if (!valor1 && !valor2 && !valor3) {
		var msg = document.getElementById('reuniones-dupecheck');
		msg.textContent = 'No assignments have been made yet. Assign roles first.';
		msg.className = 'info-msg warning';
		msg.style.display = 'block';
		return;
	}

	if (valor1 == valor2 || valor1 == valor3) {
		repetidos = 1;
	}
	if (valor2 == valor1 || valor2 == valor3) {
		repetidos = 1;
	}
	if (valor3 == valor1 || valor3 == valor2) {
		repetidos = 1;
	}

	var msg = document.getElementById('reuniones-dupecheck');
	if (repetidos == 1) {
		msg.textContent = '¡Pucha!!!! There are duplicate assignments. Try reassigning roles.';
		msg.className = 'info-msg warning';
	} else {
		msg.textContent = '¡¡Yupi!!!! No duplicates found — everyone has a unique role!';
		msg.className = 'info-msg success';
	}
	msg.style.display = 'block';
}

// Original function: devolverIndex — alert replaced with inline message
function reunionesAssign(campo) {
	hideError('reuniones-error');
	var tamano = (reunionesValues.length) - 1;
	if (tamano < 2) {
		showError('reuniones-error', 'Epa! There are fewer than three names. You must enter at least three names to make assignments.');
		return;
	}

	var x = Math.floor((Math.random() * (tamano + 1)));
	var resultado = reunionesValues[x];
	document.getElementById(campo).value = resultado;
}

function reunionesReset() {
	reunionesValues = [];
	document.getElementById('reuniones-name').value = '';
	document.getElementById('reuniones-comida').value = '';
	document.getElementById('reuniones-bebida').value = '';
	document.getElementById('reuniones-entretenimiento').value = '';
	document.getElementById('reuniones-listtext').textContent = '';
	document.getElementById('reuniones-list-area').style.display = 'none';
	document.getElementById('reuniones-dupecheck').style.display = 'none';
	hideError('reuniones-error');
}
