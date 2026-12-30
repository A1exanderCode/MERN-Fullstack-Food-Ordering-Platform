import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import DetailsSection from "./DetailsSection";
import { Separator } from "@/components/ui/separator";
import CuisinesSection from "./CuisinesSection";
import MenuSection from "./MenuSection";
import ImageSection from "./ImageSection";
import LoadingButton from "@/components/LoadingButton";
import { Button } from "@/components/ui/button";

const requiredNumber = (fieldName: string) =>
    z.preprocess(
        (value: string | number | undefined) => {
            if(typeof value == "string"){
                return value.trim() === ""
                    ? undefined
                    : Number(value);
            }
            return value;
        },
        z.number({
            error: (issue) => 
                issue.input === undefined
                    ? `${fieldName} is required`
                    : `${fieldName} must be a valid number`,
        })
    );

const formSchema = z.object({
    restaurantName: z
                    .string({ error: "Restaurant name is required" })
                    .trim()
                    .min(1, "Restaurant name is required"),
    city: z
            .string({ error: "City is required" })
            .trim()
            .min(1, "City is required"),
    country: z
                .string({ error: "Country is required" })
                .trim()
                .min(1, "Country is required"),
    deliveryPrice: requiredNumber("Delivery price"),
    estimatedDeliveryTime: requiredNumber("Estimated delivery time"),

    cuisines: z.array(z.string()).min(1, {
        error: "Please select at least one item",
    }),
    menuItems: z.array(
        z.object({
            name: z
                    .string({ error: "Menu item name is required" })
                    .trim()
                    .min(1, "Menu item is required"),
            price: requiredNumber("Menu item price"),
        })
    ).min(1, {
        error: "Please add at least one menu item"
    }),
    imageFile: z.instanceof(File, { error: "Image is required" }),
});

type restaurantFormData = z.infer<typeof formSchema>

type Props = {
    onSave: (restaurantFormData: FormData) => void;
    isLoading: boolean;
};

const ManageRestaurantForm = ({ onSave, isLoading }: Props) => {
    const form = useForm<restaurantFormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            cuisines: [],
            menuItems: [{ name: "", price: 0 }],
        },
    });

    const onSubmit = (formDataJson: restaurantFormData) => {
        // TODO - Convert formDataJson to a new FormData object
    }

    return(
        <Form {...form}>
            <form 
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8 bg-gray-50 p-10 rounded-lg"
            >
                <DetailsSection />
                <Separator />
                <CuisinesSection />
                <Separator />
                <MenuSection />
                <Separator />
                <ImageSection />
                {isLoading ? <LoadingButton/> : <Button type="submit">Submit</Button>}
            </form>
        </Form>
    )
};

export default ManageRestaurantForm;