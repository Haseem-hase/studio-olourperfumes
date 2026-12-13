import { bestSellerType } from "./bestSeller";
import { categoryType } from "./category";
import { categoryBentoCard } from "./categoryBentoCard";
import { contactEnquiry } from "./contactEnquiry";
import { heroSection } from "./heroSection";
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
    heroSection,
    categoryBentoCard,
    contactEnquiry,

    //reusable objects
    perfumeVariantType,
    perfumeImageType,
    perfumeTabType,

]
