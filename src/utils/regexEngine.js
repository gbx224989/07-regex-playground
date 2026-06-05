export function executeRegex(pattern, flags, testString) {
  if (!pattern || !testString) {
    return { matches: [], error: null, executionTime: 0 };
  }

  try {
    const start = performance.now();
    const regex = new RegExp(pattern, flags);
    const matches = [];
    let match;

    if (flags.includes('g')) {
      while ((match = regex.exec(testString)) !== null) {
        matches.push({
          value: match[0],
          index: match.index,
          endIndex: match.index + match[0].length,
          groups: match.slice(1).map((g, i) => ({
            index: i + 1,
            value: g || '',
          })),
          namedGroups: match.groups ? { ...match.groups } : null,
        });
        if (match[0].length === 0) regex.lastIndex++;
      }
    } else {
      match = regex.exec(testString);
      if (match) {
        matches.push({
          value: match[0],
          index: match.index,
          endIndex: match.index + match[0].length,
          groups: match.slice(1).map((g, i) => ({
            index: i + 1,
            value: g || '',
          })),
          namedGroups: match.groups ? { ...match.groups } : null,
        });
      }
    }

    const executionTime = performance.now() - start;
    return { matches, error: null, executionTime };
  } catch (err) {
    return { matches: [], error: err.message, executionTime: 0 };
  }
}

export function explainRegex(pattern) {
  if (!pattern) return [];

  const explanations = [];
  let i = 0;

  while (i < pattern.length) {
    const char = pattern[i];

    if (char === '\\' && i + 1 < pattern.length) {
      const next = pattern[i + 1];
      const escapeMap = {
        'd': 'Any digit (0-9)',
        'D': 'Any non-digit',
        'w': 'Any word character (a-z, A-Z, 0-9, _)',
        'W': 'Any non-word character',
        's': 'Any whitespace',
        'S': 'Any non-whitespace',
        'b': 'Word boundary',
        'B': 'Non-word boundary',
        'n': 'Newline',
        'r': 'Carriage return',
        't': 'Tab',
        '.': 'Literal dot',
        '\\': 'Literal backslash',
        '/': 'Literal forward slash',
        '(': 'Literal opening parenthesis',
        ')': 'Literal closing parenthesis',
        '[': 'Literal opening bracket',
        ']': 'Literal closing bracket',
        '{': 'Literal opening brace',
        '}': 'Literal closing brace',
        '+': 'Literal plus',
        '*': 'Literal asterisk',
        '?': 'Literal question mark',
        '^': 'Literal caret',
        '$': 'Literal dollar sign',
        '|': 'Literal pipe',
      };
      explanations.push({
        pattern: `\\${next}`,
        description: escapeMap[next] || `Escaped character: ${next}`,
        position: i,
      });
      i += 2;
    } else if (char === '[') {
      let end = pattern.indexOf(']', i + 1);
      if (end === -1) end = pattern.length;
      const content = pattern.slice(i, end + 1);
      let desc = 'Character class: ';
      if (content[1] === '^') {
        desc += 'NOT any of ' + content.slice(2, -1);
      } else {
        desc += 'any of ' + content.slice(1, -1);
      }
      explanations.push({
        pattern: content,
        description: desc,
        position: i,
      });
      i = end + 1;
    } else if (char === '(') {
      let desc = 'Capturing group start';
      if (pattern[i + 1] === '?' && pattern[i + 2] === ':') {
        desc = 'Non-capturing group start';
        explanations.push({ pattern: '(?:', description: desc, position: i });
        i += 3;
      } else if (pattern[i + 1] === '?' && pattern[i + 2] === '=') {
        desc = 'Positive lookahead';
        explanations.push({ pattern: '(?=', description: desc, position: i });
        i += 3;
      } else if (pattern[i + 1] === '?' && pattern[i + 2] === '!') {
        desc = 'Negative lookahead';
        explanations.push({ pattern: '(?!', description: desc, position: i });
        i += 3;
      } else {
        explanations.push({ pattern: '(', description: desc, position: i });
        i++;
      }
    } else if (char === ')') {
      explanations.push({ pattern: ')', description: 'Group end', position: i });
      i++;
    } else if (char === '{') {
      let end = pattern.indexOf('}', i + 1);
      if (end === -1) {
        explanations.push({ pattern: '{', description: 'Literal opening brace', position: i });
        i++;
      } else {
        const content = pattern.slice(i + 1, end);
        const parts = content.split(',');
        let desc;
        if (parts.length === 1) {
          desc = `Exactly ${parts[0]} times`;
        } else if (parts[1] === '') {
          desc = `${parts[0]} or more times`;
        } else {
          desc = `Between ${parts[0]} and ${parts[1]} times`;
        }
        explanations.push({
          pattern: pattern.slice(i, end + 1),
          description: desc,
          position: i,
        });
        i = end + 1;
      }
    } else if (char === '*') {
      const lazy = pattern[i + 1] === '?';
      explanations.push({
        pattern: lazy ? '*?' : '*',
        description: lazy ? 'Zero or more times (lazy)' : 'Zero or more times (greedy)',
        position: i,
      });
      i += lazy ? 2 : 1;
    } else if (char === '+') {
      const lazy = pattern[i + 1] === '?';
      explanations.push({
        pattern: lazy ? '+?' : '+',
        description: lazy ? 'One or more times (lazy)' : 'One or more times (greedy)',
        position: i,
      });
      i += lazy ? 2 : 1;
    } else if (char === '?') {
      explanations.push({
        pattern: '?',
        description: 'Zero or one time (optional)',
        position: i,
      });
      i++;
    } else if (char === '.') {
      explanations.push({
        pattern: '.',
        description: 'Any character (except newline)',
        position: i,
      });
      i++;
    } else if (char === '^') {
      explanations.push({
        pattern: '^',
        description: 'Start of string/line',
        position: i,
      });
      i++;
    } else if (char === '$') {
      explanations.push({
        pattern: '$',
        description: 'End of string/line',
        position: i,
      });
      i++;
    } else if (char === '|') {
      explanations.push({
        pattern: '|',
        description: 'OR - match either side',
        position: i,
      });
      i++;
    } else {
      explanations.push({
        pattern: char,
        description: `Literal "${char}"`,
        position: i,
      });
      i++;
    }
  }

  return explanations;
}
