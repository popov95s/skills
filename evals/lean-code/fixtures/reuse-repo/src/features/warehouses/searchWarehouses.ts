import type { SearchTerms } from "../../shared/searchTerms"
export const searchWarehouses = (terms: SearchTerms) => ({ q: terms.keywords.join(" "), not: terms.excluded, lang: terms.language })
