import { categoryType } from "./category";
import { perfumeImageType } from "./objects/perfumeImage";
import { perfumeTabType } from "./objects/perfumeTab";
import { perfumeVariantType } from "./objects/perfumeVariant";
import { perfumeCollectionType } from "./perfumeCollection";

export const schemaTypes = [
    categoryType,
    perfumeCollectionType,
    perfumeVariantType,
    perfumeImageType,
    perfumeTabType,
]
