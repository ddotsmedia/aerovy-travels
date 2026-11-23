// Root ESLint config: delegates to the shared preset so root-level scripts
// (lint-staged, CI, editor integration) lint the repo the same way as every workspace.
import base from "@aerovy/config/eslint/base";

export default [...base, { rules: { "@typescript-eslint/no-non-null-assertion": "off" } }];
