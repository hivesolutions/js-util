import hive from "eslint-config-hive";
import tseslint from "typescript-eslint";

export default [
    {
        ignores: ["dist/**"]
    },
    ...hive,
    {
        rules: {
            "no-var": "off",
            "no-empty": ["error", { allowEmptyCatch: true }],
            "no-unused-vars": [
                "error",
                {
                    args: "none",
                    vars: "all",
                    caughtErrors: "none",
                    ignoreRestSiblings: true
                }
            ]
        }
    },
    ...tseslint.configs.recommended.map(config => ({
        ...config,
        files: ["types/**/*.ts"]
    }))
];
