import type { SearchTerms } from "../../shared/searchTerms"
export const searchTenders = (terms: SearchTerms) => ({ q: terms.keywords.join(" "), not: terms.excluded, lang: terms.language })
