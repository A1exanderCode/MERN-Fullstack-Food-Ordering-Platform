import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@base-ui/react"
import { useFormContext } from "react-hook-form"

const DetailsSection = () => {
    // To access the form context, 
    const { control } = useFormContext()

    return (
        <div className="space-y-2">
            <div>
                <h2 className="text-2xl font-bold">Details</h2>
                <FormDescription>
                    Enter the details about yout restaurant
                </FormDescription>
            </div>
            <FormField 
                control={control}
                name="restaurantName"
                render={( {field} ) => <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                        <Input {...field} className="bg-white"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>}
            />
            <div className="flex gap-4">
                <FormField 
                    control={control}
                    name="city"
                    render={( {field} ) => (
                        <FormItem className="flex-1">
                            <FormLabel>City</FormLabel>
                            <FormControl>
                                <Input {...field} className="bg-white" placeholder="London, ON"/>
                            </FormControl>
                        </FormItem>
                    )}
                />
                <FormField 
                    control={control}
                    name="country"
                    render={( {field} ) => (
                        <FormItem className="flex-1">
                            <FormLabel>Country</FormLabel>
                            <FormControl>
                                <Input {...field} className="bg-white" placeholder="Canada"/>
                            </FormControl>
                        </FormItem>
                    )}
                />
            </div>
            <FormField 
                control={control}
                name="deliveryPrice"
                render={( {field} ) => <FormItem>
                    <FormLabel>Delivery Price (CAD$)</FormLabel>
                    <FormControl> 
                        <Input {...field} className="bg-white" placeholder="5" />
                    </FormControl>
                </FormItem>}
            />
            <FormField 
                control={control}
                name="estimatedDeliveryTime"
                render={( {field} ) => <FormItem>
                    <FormLabel>Estimated Delivery Time (minutes)</FormLabel>
                    <FormControl>
                        <Input {...field} className="bg-white" placeholder="30" />
                    </FormControl>
                </FormItem>}
            />
        </div>
    )
}

export default DetailsSection