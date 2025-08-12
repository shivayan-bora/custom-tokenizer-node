#!/usr/bin/env node

import { readFileSync } from 'fs';

class CharacterTokenizer {
  constructor() {
    this.vocabFile = './vocab.json';
    this.vocab = new Map();
    this.reverseVocab = new Map();
    this.loadVocabulary();
  }

  loadVocabulary() {
    const data = JSON.parse(readFileSync(this.vocabFile, 'utf8'));
    data.forEach(item => {
      this.vocab.set(item.char, item.id);
      this.reverseVocab.set(item.id, item.char);
    });
  }

  encode(text) {
    const ids = [];

    // Add BOS token at the start of the statement
    ids.push(this.vocab.get('<BOS>'));

    // Encode each character
    for (const char of text) {
      const id = this.vocab.get(char);
      ids.push(id !== undefined ? id : this.vocab.get('<UNK>'));
    }

    // Add EOS token at the end of the statement
    ids.push(this.vocab.get('<EOS>'));

    return ids;
  }

  decode(ids) {
    const chars = [];

    for (const id of ids) {
      const char = this.reverseVocab.get(id);

      // Skip special tokens
      if (char && !['<PAD>', '<UNK>', '<BOS>', '<EOS>'].includes(char)) {
        chars.push(char);
      }
    }

    return chars.join('');
  }
}

// CLI
const args = process.argv.slice(2);
const command = args[0];
const tokenizer = new CharacterTokenizer();

if (command === 'encode') {
  const text = args.slice(1).join(' ');
  console.log(`Input: ${text}`)
  const ids = tokenizer.encode(text);
  console.log('Output: ', ids.join(' '));
} else if (command === 'decode') {
  const ids = args.slice(1).join(' ').split(' ').map(Number);
  console.log(`Input: ${ids}`)
  const text = tokenizer.decode(ids);
  console.log(`Output: ${text}`)
} else {
  console.log('Usage:');
  console.log('  tokenize encode "text"');
  console.log('  tokenize node tokenizer.js decode "1 2 3"');
}
