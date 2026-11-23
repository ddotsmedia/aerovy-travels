import base from "@aerovy/config/eslint/next";

// Non-null assertions are used on static lookup tables (destinations, slides) and array indices.
export default [...base, { rules: { "@typescript-eslint/no-non-null-assertion": "off" } }];
