"use client"

import { authClient } from "@/lib/auth-client"
import { 
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "./ui/alert-dialog"


interface UpgradeModelProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const UpgradeModel = ({
    open,
    onOpenChange
}: UpgradeModelProps) => {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Upgrade To Pro</AlertDialogTitle>
                    <AlertDialogDescription>
                        You need an active subscription to preform this action
                    </AlertDialogDescription>
                </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => authClient.checkout({ slug: "pro" })}
                        >
                            Upgrade Now
                        </AlertDialogAction>
                    </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}