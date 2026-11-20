/*
 * Stack application: Infix → Postfix conversion and Postfix evaluation.
 * Frames: { i, stack:[], out:[], rows:[{sym, action, stack, out}], l, m, err }
 */
const PREC = { '^': 3, '*': 2, '/': 2, '%': 2, '+': 1, '-': 1 };
const isOp = (c) => c in PREC;
const rightAssoc = (c) => c === '^';

export function tokenize(expr) {
  const tokens = [];
  const s = expr.replace(/\s+/g, '');
  for (let i = 0; i < s.length; ) {
    if (/[0-9]/.test(s[i])) {
      let j = i;
      while (j < s.length && /[0-9]/.test(s[j])) j++;
      tokens.push(s.slice(i, j));
      i = j;
    } else {
      tokens.push(s[i]);
      i++;
    }
  }
  return tokens;
}

export function infixToPostfix(expr) {
  const tokens = tokenize(expr);
  const stack = [];
  const out = [];
  const rows = [];
  const steps = [];
  const push = (i, action, l, extra = {}) => {
    const row = { sym: tokens[i] ?? '—', action, stack: stack.join(' '), out: out.join(' ') };
    rows.push(row);
    steps.push({ i, stack: stack.slice(), out: out.slice(), rows: rows.slice(), tokens, l, m: action, ...extra });
  };
  if (!tokens.length) return [{ i: -1, stack: [], out: [], rows: [], tokens, l: 0, m: 'Enter an expression.', err: true }];

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (/^[A-Za-z0-9]+$/.test(t)) {
      out.push(t);
      push(i, `Operand ${t}: add it straight to the output.`, 2);
    } else if (t === '(') {
      stack.push(t);
      push(i, `'(' : push it onto the stack.`, 3);
    } else if (t === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        const op = stack.pop();
        out.push(op);
        push(i, `')' : pop ${op} to output.`, 4);
      }
      if (!stack.length) {
        push(i, 'Mismatched parenthesis: no matching "(" found.', 4, { err: true });
        return steps;
      }
      stack.pop();
      push(i, `')' : discard the matching '('.`, 4);
    } else if (isOp(t)) {
      while (
        stack.length &&
        isOp(stack[stack.length - 1]) &&
        (PREC[stack[stack.length - 1]] > PREC[t] || (PREC[stack[stack.length - 1]] === PREC[t] && !rightAssoc(t)))
      ) {
        const op = stack.pop();
        out.push(op);
        push(i, `Operator ${t}: top ${op} has higher or equal precedence, so pop it to output.`, 5);
      }
      stack.push(t);
      push(i, `Push operator ${t} onto the stack.`, 6);
    } else {
      push(i, `Invalid symbol "${t}".`, 1, { err: true });
      return steps;
    }
  }
  while (stack.length) {
    const op = stack.pop();
    if (op === '(') {
      push(tokens.length, 'Mismatched parenthesis: "(" was never closed.', 7, { err: true });
      return steps;
    }
    out.push(op);
    push(tokens.length, `End of input: pop ${op} to output.`, 7);
  }
  push(tokens.length, `Postfix expression: ${out.join(' ')}`, 8, { done: true });
  return steps;
}

/* Evaluates a postfix expression with numeric operands. Returns frames. */
export function evaluatePostfix(tokens) {
  const stack = [];
  const steps = [];
  const rows = [];
  const push = (i, action, l, extra = {}) => {
    rows.push({ sym: tokens[i] ?? '—', action, stack: stack.join(' '), out: '' });
    steps.push({ i, stack: stack.slice(), out: [], rows: rows.slice(), tokens, l, m: action, ...extra });
  };
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (/^[0-9]+$/.test(t)) {
      stack.push(Number(t));
      push(i, `Number ${t}: push it.`, 10);
    } else if (isOp(t)) {
      if (stack.length < 2) { push(i, 'Not enough operands. Invalid expression.', 11, { err: true }); return steps; }
      const b = stack.pop();
      const a = stack.pop();
      let r;
      if (t === '+') r = a + b;
      else if (t === '-') r = a - b;
      else if (t === '*') r = a * b;
      else if (t === '/') r = b === 0 ? NaN : Math.trunc(a / b);
      else if (t === '%') r = a % b;
      else r = a ** b;
      stack.push(r);
      push(i, `Operator ${t}: pop ${b} and ${a}, compute ${a} ${t} ${b} = ${r}, push ${r}.`, 11);
    }
  }
  push(tokens.length, stack.length === 1 ? `Result = ${stack[0]}` : 'Invalid expression.', 12, { done: stack.length === 1, err: stack.length !== 1 });
  return steps;
}
