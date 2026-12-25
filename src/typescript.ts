import { defineConfig } from "oxlint"

const restrictedSyntax = [
  {
    selector:
      "ObjectExpression > SpreadElement > ConditionalExpression:matches([consequent.properties.length=0], [alternate.properties.length=0])",
    message:
      "Make the property accept `undefined`, use a null coalescing operator `??` or build the optional property on an explicitly typed object. Otherwise, this statement is not type safe and typescript will not warn of typos.",
  },
]

export const allowReExports = defineConfig({
  rules: {
    "eslint-js/no-restricted-syntax": ["error", ...restrictedSyntax],
    "unicorn/prefer-export-from": "off",
  },
})

export default defineConfig({
  plugins: ["import", "node", "oxc", "promise", "typescript", "unicorn"],
  jsPlugins: [{ name: "eslint-js", specifier: "oxlint-plugin-eslint" }],
  options: {
    typeAware: true,
  },
  env: {
    builtin: true,
  },
  rules: {
    // ESLINT - CORRECTNESS
    "constructor-super": "off", // This rule can be disabled for TypeScript code, as the TypeScript compiler enforces this check.
    "no-async-promise-executor": "error",
    "no-caller": "error",
    "no-compare-neg-zero": "error",
    "no-cond-assign": "error",
    "no-constant-condition": [
      "error",
      {
        checkLoops: false,
      },
    ],
    "no-control-regex": "error",
    "no-debugger": "error",
    "no-delete-var": "error",
    "no-duplicate-case": "error",
    "no-empty-character-class": "error",
    "no-empty-pattern": "error",
    "no-eval": "error",
    "no-ex-assign": "error",
    "no-extra-boolean-cast": "error",
    "no-global-assign": "error",
    "no-import-assign": "error",
    "no-invalid-regexp": "error",
    "no-irregular-whitespace": "error",
    "no-iterator": "error",
    "no-loss-of-precision": "error",
    "no-misleading-character-class": "error",
    "no-self-assign": [
      "error",
      {
        props: true,
      },
    ],
    "no-shadow-restricted-names": "error",
    "no-sparse-arrays": "error",
    "no-unreachable": "error",
    "no-unsafe-finally": "error",
    "no-unused-expressions": [
      "error",
      {
        allowShortCircuit: true,
        allowTaggedTemplates: true,
        allowTernary: true,
        enforceForJSX: false,
      },
    ],
    "no-unused-vars": [
      "error",
      {
        varsIgnorePattern: "^_",
        argsIgnorePattern: "^_",
      },
    ],
    "no-useless-backreference": "error",
    "no-useless-catch": "error",
    "no-useless-escape": "error",
    "no-useless-rename": "error",
    "no-with": "error",
    "use-isnan": [
      "error",
      {
        enforceForIndexOf: true,
        enforceForSwitchCase: true,
      },
    ],
    "valid-typeof": [
      "error",
      {
        requireStringLiterals: true,
      },
    ],

    // ESLINT - SUSPICIOUS
    "no-extend-native": "error",
    "no-extra-bind": "error",
    "no-new": "error",
    "no-unmodified-loop-condition": "error",
    "no-unneeded-ternary": [
      "error",
      {
        defaultAssignment: false,
      },
    ],
    "no-useless-constructor": "error",

    // ESLINT - STYLE
    curly: ["error", "all"],

    // ESLINT - RESTRICTION
    "eslint-js/no-restricted-syntax": [
      "error",
      ...restrictedSyntax,
      {
        selector: "ExportNamedDeclaration[source], ExportAllDeclaration",
        message: "Import directly from the module that defines the export.",
      },
    ],

    // ESLINT - EXTRAS
    "no-throw-literal": "off", // only-throw-error covers this
    "accessor-pairs": [
      "error",
      {
        enforceForClassMembers: true,
        getWithoutSet: false,
        setWithoutGet: true,
      },
    ],
    "array-callback-return": [
      "error",
      {
        allowImplicit: false,
        allowVoid: false,
        checkForEach: false,
      },
    ],
    "default-case-last": "error",
    eqeqeq: ["error", "always"],
    "new-cap": [
      "error",
      {
        capIsNew: false,
        newIsCap: true,
        properties: true,
      },
    ],
    "no-array-constructor": "error",
    "no-case-declarations": "error",
    "no-console": "error",
    "no-empty": [
      "error",
      {
        allowEmptyCatch: true,
      },
    ],
    "no-fallthrough": "error",
    "no-labels": [
      "error",
      {
        allowLoop: false,
        allowSwitch: false,
      },
    ],
    "no-lone-blocks": "error",
    "no-multi-str": "error",
    "no-new-func": "error",
    "no-new-wrappers": "error",
    "no-proto": "error",
    "no-prototype-builtins": "error",
    "no-regex-spaces": "error",
    "no-return-assign": ["error", "except-parens"],
    "no-self-compare": "error",
    "no-sequences": "error",
    "no-template-curly-in-string": "error",
    "no-use-before-define": [
      "error",
      {
        classes: false,
        enums: false,
        functions: false,
        typedefs: false,
        variables: false,
      },
    ],
    "no-useless-call": "error",
    "no-useless-computed-key": "error",
    "no-var": "error",
    "no-void": [
      "error",
      {
        allowAsStatement: true,
      },
    ],
    "no-warning-comments": "error",
    "object-shorthand": ["error", "properties"],
    "prefer-const": [
      "error",
      {
        destructuring: "all",
        ignoreReadBeforeAssign: false,
      },
    ],
    "prefer-promise-reject-errors": "error",
    "prefer-regex-literals": [
      "error",
      {
        disallowRedundantWrapping: true,
      },
    ],
    "symbol-description": "error",
    "unicode-bom": ["error", "never"],
    yoda: ["error", "never"],

    // IMPORT - CORRECTNESS
    "import/default": "error",
    "import/namespace": "error",

    // IMPORT - SUSPICIOUS
    "import/no-absolute-path": [
      "error",
      {
        amd: false,
        commonjs: true,
        esmodule: true,
      },
    ],
    "import/no-empty-named-blocks": "error",
    "import/no-named-as-default": "error",
    "import/no-named-as-default-member": "error",
    "import/no-namespace": ["error", { ignore: ["node:fs"] }],
    "import/no-self-import": "error",
    "import/no-unassigned-import": [
      "error",
      {
        allow: ["**/*.css"],
      },
    ],

    // IMPORT - STYLE
    "import/consistent-type-specifier-style": ["error", "prefer-top-level-if-only-type-imports"],
    "import/first": "error",
    "import/no-duplicates": "error",
    "import/no-named-default": "error",

    // NODE - EXTRAS
    "node/handle-callback-err": ["error", "^(err|error)$"],
    "node/no-exports-assign": "error",
    "node/no-new-require": "error",
    "node/no-path-concat": "error",

    // OXC - CORRECTNESS
    "oxc/bad-array-method-on-arguments": "error",
    "oxc/bad-char-at-comparison": "error",
    "oxc/bad-comparison-sequence": "error",
    "oxc/bad-match-all-arg": "error",
    "oxc/bad-min-max-func": "error",
    "oxc/bad-object-literal-comparison": "error",
    "oxc/bad-replace-all-arg": "error",
    "oxc/const-comparisons": "error",
    "oxc/double-comparisons": "error",
    "oxc/erasing-op": "error",
    "oxc/missing-throw": "error",
    "oxc/number-arg-out-of-range": "error",
    "oxc/only-used-in-recursion": "error",
    "oxc/uninvoked-array-callback": "error",

    // OXC - SUSPICIOUS
    "oxc/approx-constant": "error",
    "oxc/misrefactored-assign-op": "error",
    "oxc/no-this-in-exported-function": "error",

    // OXC - PEDANTIC
    "oxc/branches-sharing-code": "error",

    // OXC - PERF
    "oxc/no-accumulating-spread": "error",
    "oxc/no-map-spread": "off", // values.map((value) => ({ ...value, other: "property" })) is a convenient way to add properties to an object that should be immutable

    // PROMISE - CORRECTNESS
    "promise/no-callback-in-promise": "error",
    "promise/no-new-statics": "error",
    "promise/valid-params": "error",

    // PROMISE - SUSPICIOUS
    "promise/always-return": "error",
    "promise/no-multiple-resolved": "error",
    "promise/no-promise-in-callback": "error",

    // PROMISE - EXTRAS
    "promise/param-names": "error",

    // TYPESCRIPT - CORRECTNESS
    "typescript/await-thenable": "error",
    "typescript/no-array-delete": "error",
    "typescript/no-base-to-string": "error",
    "typescript/no-duplicate-enum-values": "error",
    "typescript/no-duplicate-type-constituents": "error",
    "typescript/no-floating-promises": "error",
    "typescript/no-for-in-array": "error",
    "typescript/no-implied-eval": "error",
    "typescript/no-meaningless-void-operator": "error",
    "typescript/no-misused-new": "error",
    "typescript/no-misused-spread": "error",
    "typescript/no-redundant-type-constituents": "error",
    "typescript/no-this-alias": [
      "error",
      {
        allowDestructuring: true,
      },
    ],
    "typescript/no-unnecessary-parameter-property-assignment": "error",
    "typescript/no-unsafe-declaration-merging": "error",
    "typescript/no-unsafe-unary-minus": "error",
    "typescript/no-useless-default-assignment": "error",
    "typescript/no-useless-empty-export": "error",
    "typescript/no-wrapper-object-types": "error",
    "typescript/prefer-as-const": "error",
    "typescript/prefer-namespace-keyword": "error",
    "typescript/require-array-sort-compare": [
      "error",
      {
        ignoreStringArrays: true,
      },
    ],
    "typescript/restrict-template-expressions": [
      "error",
      {
        allowNumber: true,
      },
    ],
    "typescript/triple-slash-reference": [
      "error",
      {
        lib: "never",
        path: "never",
        types: "never",
      },
    ],
    "typescript/unbound-method": [
      "error",
      {
        ignoreStatic: false,
      },
    ],

    // TYPESCRIPT - SUSPICIOUS
    "typescript/consistent-return": "off", // noImplicitReturns does this for you, see https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-return.html
    "typescript/no-extraneous-class": [
      "error",
      {
        allowWithDecorator: true,
      },
    ],
    "typescript/no-unnecessary-boolean-literal-compare": "error",
    "typescript/no-unnecessary-template-expression": "error",
    "typescript/no-unnecessary-type-arguments": "error",
    "typescript/no-unnecessary-type-assertion": "error",
    "typescript/no-unnecessary-type-constraint": "error",
    "typescript/no-unnecessary-type-conversion": "error",
    "typescript/no-unnecessary-type-parameters": "error",
    "typescript/no-unsafe-enum-comparison": "error",
    "typescript/no-unsafe-type-assertion": "error",

    // TYPESCRIPT - EXTRAS
    "typescript/adjacent-overload-signatures": "error",
    "typescript/array-type": [
      "error",
      {
        default: "array-simple",
      },
    ],
    "typescript/ban-ts-comment": [
      "error",
      {
        minimumDescriptionLength: 3,
        "ts-check": false,
        "ts-expect-error": "allow-with-description",
        "ts-ignore": true,
        "ts-nocheck": true,
      },
    ],
    "typescript/ban-tslint-comment": "error",
    "typescript/class-literal-property-style": ["error", "fields"],
    "typescript/consistent-generic-constructors": ["error", "constructor"],
    "typescript/consistent-indexed-object-style": ["error", "record"],
    "typescript/consistent-type-assertions": [
      "error",
      {
        assertionStyle: "as",
        objectLiteralTypeAssertions: "never",
      },
    ],
    "typescript/consistent-type-exports": [
      "error",
      {
        fixMixedExportsWithInlineTypeSpecifier: true,
      },
    ],
    "typescript/consistent-type-imports": [
      "error",
      {
        disallowTypeAnnotations: true,
        fixStyle: "inline-type-imports",
        prefer: "type-imports",
      },
    ],
    "typescript/dot-notation": [
      "error",
      {
        allowIndexSignaturePropertyAccess: false,
        allowKeywords: true,
        allowPattern: "",
        allowPrivateClassPropertyAccess: false,
        allowProtectedClassPropertyAccess: false,
      },
    ],
    "typescript/explicit-function-return-type": [
      "error",
      {
        allowDirectConstAssertionInArrowFunctions: true,
        allowHigherOrderFunctions: true,
        allowTypedFunctionExpressions: true,
      },
    ],
    "typescript/explicit-member-accessibility": "error",
    "typescript/method-signature-style": "error",
    "typescript/no-confusing-void-expression": [
      "error",
      {
        ignoreArrowShorthand: false,
        ignoreVoidOperator: false,
      },
    ],
    "typescript/no-dynamic-delete": "error",
    "typescript/no-empty-object-type": "error",
    "typescript/no-explicit-any": "error",
    "typescript/no-invalid-void-type": [
      "error",
      {
        allowAsThisParameter: true,
      },
    ],
    "typescript/no-misused-promises": "error",
    "typescript/no-namespace": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/no-require-imports": "error",
    "typescript/no-unsafe-argument": "error",
    "typescript/no-unsafe-function-type": "error",
    "typescript/only-throw-error": "error",
    "typescript/prefer-function-type": "error",
    "typescript/prefer-includes": "error",
    "typescript/prefer-nullish-coalescing": [
      "error",
      {
        ignoreConditionalTests: false,
        ignoreMixedLogicalExpressions: false,
      },
    ],
    "typescript/prefer-readonly": "error",
    "typescript/prefer-reduce-type-parameter": "error",
    "typescript/prefer-return-this-type": "error",
    "typescript/prefer-ts-expect-error": "error",
    "typescript/promise-function-async": "error",
    "typescript/restrict-plus-operands": [
      "error",
      {
        skipCompoundAssignments: false,
      },
    ],
    "typescript/return-await": ["error", "always"],
    "typescript/strict-boolean-expressions": [
      "error",
      {
        allowAny: false,
        allowNullableBoolean: false,
        allowNullableNumber: false,
        allowNullableObject: false,
        allowNullableString: false,
        allowNumber: false,
        allowString: false,
      },
    ],

    // UNICORN - CORRECTNESS
    "unicorn/no-await-in-promise-methods": "error",
    "unicorn/no-empty-file": "error",
    "unicorn/no-invalid-fetch-options": "error",
    "unicorn/no-invalid-remove-event-listener": "error",
    "unicorn/no-new-array": "error",
    "unicorn/no-single-promise-in-promise-methods": "error",
    "unicorn/no-thenable": "error",
    "unicorn/no-unnecessary-await": "error",
    "unicorn/no-useless-fallback-in-spread": "error",
    "unicorn/no-useless-length-check": "error",
    "unicorn/no-useless-spread": "error",
    "unicorn/prefer-set-size": "error",
    "unicorn/prefer-string-starts-ends-with": "error",

    // UNICORN - SUSPICIOUS
    "unicorn/consistent-function-scoping": "error",
    "unicorn/no-accessor-recursion": "error",
    "unicorn/no-array-fill-with-reference-type": "error",
    "unicorn/no-array-reverse": "error",
    "unicorn/no-array-sort": "off", // The rule doesn't have good configuration options and flags a lot of fine use cases
    "unicorn/no-confusing-array-with": "error",
    "unicorn/no-instanceof-builtins": "error",
    "unicorn/prefer-add-event-listener": "error",
    "unicorn/require-module-specifiers": "error",
    "unicorn/require-post-message-target-origin": "error",

    // UNICORN - PERF
    "unicorn/prefer-array-find": "error",
    "unicorn/prefer-array-flat-map": "error",
    "unicorn/prefer-set-has": "error",

    // UNICORN - RESTRICTION
    "unicorn/import-style": ["error", { styles: { "node:fs": { namespace: true } } }],
    "unicorn/prefer-export-from": "error",
    "unicorn/prefer-node-protocol": "error",

    // UNICORN - STYLE
    "unicorn/custom-error-definition": "error",
    "unicorn/error-message": "error",
    "unicorn/prefer-object-from-entries": "error",
    "unicorn/throw-new-error": "error",
  },
  overrides: [
    {
      files: ["**/*.{test,spec}.{ts,tsx}"],
      rules: {
        // UNICORN - SUSPICIOUS
        "unicorn/consistent-function-scoping": "off", // Useful to keep functions scoped to their test
      },
    },
  ],
})
