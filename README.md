# Custom Character by Character Tokenizer CLI tool in Node.js

- This contains the code for a very simple custom character by character tokenizer cli tool in node.js.
- Here, the vocabulary contains characters mapped to their ASCII values with special characters like `<PAD>`, `<UNK>`, `<BOS>`, `<EOS>` with a negative value.

## Setup

- Clone the repository.
- Once cloned, inside the folder, run `npm link` to install the package globally.
- You can use the `tokenize` command to encode or decode a string into tokens.
- Once done, you can run any one of the following commands to remove this package from your global:
  - `npm uninstall -g tokenize`
  - `npm unlink`

## Usage

```bash
tokenize encode "Hello World"

tokenize decode -3 72 101 108 108 111 32 87 111 114 108 100 -4
```

## Sample Outputs

### Encode

```bash
󱞪 tokenize encode 'Hello World'
Input: Hello World
Output:  -3 72 101 108 108 111 32 87 111 114 108 100 -4
```

### Decode

```bash
󱞪 tokenize decode -3 72 101 108 108 111 32 87 111 114 108 100 -4
Input: -3,72,101,108,108,111,32,87,111,114,108,100,-4
Output: Hello World
```
