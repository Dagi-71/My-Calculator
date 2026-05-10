(function() {
  // DOM elements
  const calcCurrent = document.getElementById('calcCurrent');
  const calcPreview = document.getElementById('calcPreview');
  const sciencePanel = document.getElementById('sciencePanel');
  const scienceToggle = document.getElementById('scienceToggle');

  // State
  let current = '0';
  let previous = null;
  let operation = null;
  let memory = 0;
  let waitingForNew = false;

  // Helper
  function formatValue(val) {
    if (val === '') return '0';
    let num = parseFloat(val);
    if (isNaN(num)) return '0';
    if (num.toString().length > 14) {
      return num.toExponential(8);
    }
    return num.toString();
  }

  function updateScreen() {
    calcCurrent.textContent = formatValue(current);
    
    if (previous !== null && operation !== null) {
      let opSym = '';
      if (operation === '+') opSym = '+';
      else if (operation === '-') opSym = '−';
      else if (operation === '*') opSym = '×';
      else if (operation === '/') opSym = '÷';
      calcPreview.textContent = `${formatValue(previous)} ${opSym}`;
    } else {
      calcPreview.textContent = '';
    }
  }

  function compute() {
    if (previous === null || operation === null) return;
    
    const prevNum = parseFloat(previous);
    const currNum = parseFloat(current);
    
    if (isNaN(prevNum) || isNaN(currNum)) return;
    
    let result;
    switch(operation) {
      case '+': result = prevNum + currNum; break;
      case '-': result = prevNum - currNum; break;
      case '*': result = prevNum * currNum; break;
      case '/': 
        if (currNum === 0) {
          current = 'Error';
          previous = null;
          operation = null;
          waitingForNew = true;
          updateScreen();
          setTimeout(() => clearAll(), 1200);
          return;
        }
        result = prevNum / currNum;
        break;
      default: return;
    }
    
    result = parseFloat(result.toFixed(10));
    current = result.toString();
    previous = null;
    operation = null;
    waitingForNew = true;
    updateScreen();
  }

  function setOperation(op) {
    if (waitingForNew && previous === null) {
      operation = op;
      return;
    }
    
    if (previous !== null && operation !== null) {
      compute();
    }
    
    previous = current;
    operation = op;
    waitingForNew = true;
    updateScreen();
  }

  function appendNumber(num) {
    if (waitingForNew) {
      current = num;
      waitingForNew = false;
    } else {
      if (num === '.' && current.includes('.')) return;
      if (current === '0' && num !== '.') {
        current = num;
      } else {
        current = current + num;
      }
    }
    updateScreen();
  }

  function clearAll() {
    current = '0';
    previous = null;
    operation = null;
    waitingForNew = false;
    updateScreen();
  }

  function backspace() {
    if (waitingForNew) return;
    if (current.length > 1) {
      current = current.slice(0, -1);
      if (current === '') current = '0';
    } else {
      current = '0';
    }
    updateScreen();
  }

  function toggleSign() {
    let num = parseFloat(current);
    if (isNaN(num)) return;
    num = -num;
    current = num.toString();
    updateScreen();
  }

  function percent() {
    let num = parseFloat(current);
    if (isNaN(num)) return;
    num = num / 100;
    current = num.toString();
    updateScreen();
  }

  // Memory functions
  function memClear() { memory = 0; }
  function memRecall() { 
    current = memory.toString();
    waitingForNew = true;
    updateScreen();
  }
  function memAdd() { memory += parseFloat(current); }
  function memSubtract() { memory -= parseFloat(current); }

  // Scientific functions
  function sqrt() {
    let num = parseFloat(current);
    if (num < 0) {
      current = 'Error';
      updateScreen();
      setTimeout(() => clearAll(), 1200);
      return;
    }
    current = Math.sqrt(num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function square() {
    let num = parseFloat(current);
    current = (num * num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function cube() {
    let num = parseFloat(current);
    current = (num * num * num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function reciprocal() {
    let num = parseFloat(current);
    if (num === 0) {
      current = 'Error';
      updateScreen();
      setTimeout(() => clearAll(), 1200);
      return;
    }
    current = (1 / num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  }

  function fact() {
    let num = parseFloat(current);
    if (num < 0 || !Number.isInteger(num)) {
      current = 'Error';
      updateScreen();
      setTimeout(() => clearAll(), 1200);
      return;
    }
    current = factorial(num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function sin() {
    let num = parseFloat(current);
    current = Math.sin(num * Math.PI / 180).toString();
    waitingForNew = true;
    updateScreen();
  }

  function cos() {
    let num = parseFloat(current);
    current = Math.cos(num * Math.PI / 180).toString();
    waitingForNew = true;
    updateScreen();
  }

  function tan() {
    let num = parseFloat(current);
    current = Math.tan(num * Math.PI / 180).toString();
    waitingForNew = true;
    updateScreen();
  }

  function log() {
    let num = parseFloat(current);
    if (num <= 0) {
      current = 'Error';
      updateScreen();
      setTimeout(() => clearAll(), 1200);
      return;
    }
    current = Math.log10(num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function ln() {
    let num = parseFloat(current);
    if (num <= 0) {
      current = 'Error';
      updateScreen();
      setTimeout(() => clearAll(), 1200);
      return;
    }
    current = Math.log(num).toString();
    waitingForNew = true;
    updateScreen();
  }

  function pi() {
    current = Math.PI.toString();
    waitingForNew = true;
    updateScreen();
  }

  function e() {
    current = Math.E.toString();
    waitingForNew = true;
    updateScreen();
  }

  // Science toggle
  let sciOpen = false;
  scienceToggle.addEventListener('click', () => {
    sciOpen = !sciOpen;
    if (sciOpen) {
      sciencePanel.classList.add('open');
      scienceToggle.innerHTML = '🌸 science mode';
    } else {
      sciencePanel.classList.remove('open');
      scienceToggle.innerHTML = '🍃 science mode';
    }
  });

  // Event binding
  document.querySelectorAll('.key-num').forEach(btn => {
    btn.addEventListener('click', () => {
      const num = btn.getAttribute('data-num');
      if (num) appendNumber(num);
    });
  });

  document.querySelectorAll('.key-op').forEach(btn => {
    btn.addEventListener('click', () => {
      const op = btn.getAttribute('data-op');
      if (op === '+') setOperation('+');
      else if (op === '-') setOperation('-');
      else if (op === '*') setOperation('*');
      else if (op === '/') setOperation('/');
    });
  });

  document.querySelector('[data-cmd="clear"]')?.addEventListener('click', clearAll);
  document.querySelector('[data-cmd="sign"]')?.addEventListener('click', toggleSign);
  document.querySelector('[data-cmd="percent"]')?.addEventListener('click', percent);
  document.querySelector('[data-cmd="back"]')?.addEventListener('click', backspace);
  document.querySelector('[data-cmd="equal"]')?.addEventListener('click', () => {
    if (previous !== null && operation !== null) compute();
  });

  document.querySelector('[data-mem="mc"]')?.addEventListener('click', memClear);
  document.querySelector('[data-mem="mr"]')?.addEventListener('click', memRecall);
  document.querySelector('[data-mem="mplus"]')?.addEventListener('click', memAdd);
  document.querySelector('[data-mem="mminus"]')?.addEventListener('click', memSubtract);

  const funcMap = {
    sqrt, square, cube, recip: reciprocal,
    sin, cos, tan, pi, log, ln, fact, e
  };

  document.querySelectorAll('[data-func]').forEach(btn => {
    btn.addEventListener('click', () => {
      const func = btn.getAttribute('data-func');
      if (funcMap[func]) funcMap[func]();
    });
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (/^[0-9]$/.test(key)) {
      e.preventDefault();
      appendNumber(key);
    } else if (key === '.') {
      e.preventDefault();
      appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
      e.preventDefault();
      const opMap = { '+': '+', '-': '-', '*': '*', '/': '/' };
      setOperation(opMap[key]);
    } else if (key === 'Enter' || key === '=') {
      e.preventDefault();
      if (previous !== null && operation !== null) compute();
    } else if (key === 'Escape') {
      e.preventDefault();
      clearAll();
    } else if (key === 'Backspace') {
      e.preventDefault();
      backspace();
    } else if (key === '%') {
      e.preventDefault();
      percent();
    }
  });

  // Initialize
  updateScreen();
})();