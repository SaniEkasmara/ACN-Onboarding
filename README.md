# Challenge

## Project description

This app validates an **Australian Company Number (ACN)**. You enter a nine-digit number (spaces are ignored). The client checks the format and applies the **ACN checksum** (weighted digits and a modulo-10 check digit) to show whether the number is **valid** or **invalid**, with an **idle** state before submission.

**How weighting works:** the first eight digits are multiplied by fixed weights 8, 7, 6, 5, 4, 3, 2, 1 (left to right). The ninth digit is the check digit, validated from the weighted sum. For example, to validate the check digit for **004 085 616**, apply weighting to digits 1 to 8:

| Digits        | 0  | 0  | 4  | 0  | 8  | 5  | 6  | 1  |
| ------------- | -- | -- | -- | -- | -- | -- | -- | -- |
| **Weight**    | 8  | 7  | 6  | 5  | 4  | 3  | 2  | 1  |
| **Digits x Weight** | 0  | 0  | 24 | 0  | 32 | 15 | 12 | 1  |

The sum of **Digits x Weight** is 84. The check uses that sum in a modulo-10 calculation so the result matches the ninth digit (here **6**), confirming the ACN.

## Versions

| Tool        | Version   |
| ----------- | --------- |
| **Angular** | 21.2.x    |
| **Node.js** | v22.22.2  |

> Use a [Node.js version supported by Angular 21](https://angular.dev/reference/versions) for local development; this project was developed with Node.js v22.22.2.

## Run the app (localhost:4200)

From the `challenge` directory:

```bash
npm install
npm start
```

Or:

```bash
ng serve
```

Open **http://localhost:4200/** in your browser. The dev server reloads when you change source files.

## Run tests

```bash
npm test
```

Or:

```bash
ng test
```

This runs the unit test suite (Vitest via the Angular CLI).
