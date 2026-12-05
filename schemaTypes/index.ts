import { bestSellerType } from "./bestSeller";
import { categoryType } from "./category";
import { perfumeImageType } from "./objects/perfumeImage";
import { perfumeTabType } from "./objects/perfumeTab";
import { perfumeVariantType } from "./objects/perfumeVariant";
import { perfumeCollectionType } from "./perfumeCollection";
import { popularProductType } from "./popularProduct";
import { signatureFavoriteType } from "./signatureFavorite";

export const schemaTypes = [
    categoryType,
    perfumeCollectionType,

    //homepage product sections
    popularProductType,
    bestSellerType,
    signatureFavoriteType,

    //reusable objects
    perfumeVariantType,
    perfumeImageType,
    perfumeTabType,

]
