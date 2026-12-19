import { Category } from "@/types";
import React, { useState } from "react";
import { Button } from "./ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Link } from "@inertiajs/react";
import CreateCategoryModal from "./create-category-modal";
import EditCategoryModal from "./edit-category-modal";
import { FolderOpen, Pencil, Plus, Trash2 } from "lucide-react";

type Props = {
    categories: Category[];
};

const ManageCategories = ({ categories }: Props) => {
    const [createOpen, setCreateOpen] = useState(false);
    const [editing, setEditing] = useState<Category | null>(null);

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                    {categories.length}{" "}
                    {categories.length === 1 ? "category" : "categories"}
                </p>
                <Button onClick={() => setCreateOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Create category
                </Button>
            </div>

            <CreateCategoryModal
                isOpen={createOpen}
                onClose={() => setCreateOpen(false)}
            />

            {editing && (
                <EditCategoryModal
                    key={editing.id}
                    isOpen={true}
                    onClose={() => setEditing(null)}
                    category={editing}
                />
            )}

            {categories.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-card px-6 py-12 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <FolderOpen className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                        <p className="font-medium">No categories yet</p>
                        <p className="text-sm text-muted-foreground">
                            Create a category to group services.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="flex flex-col rounded-xl border bg-card p-5 shadow-sm"
                        >
                            <div className="mb-2 flex items-start justify-between gap-3">
                                <h3 className="font-semibold">
                                    {category.name}
                                </h3>
                                <div className="flex shrink-0 gap-1">
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8"
                                        aria-label={`Edit ${category.name}`}
                                        onClick={() => setEditing(category)}
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                    <AlertDialog>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                            aria-label={`Delete ${category.name}`}
                                            asChild
                                        >
                                            <AlertDialogTrigger>
                                                <Trash2 className="h-4 w-4" />
                                            </AlertDialogTrigger>
                                        </Button>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>
                                                    Delete this category?
                                                </AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be
                                                    undone. Services linked to
                                                    this category may also be
                                                    removed.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>
                                                    Cancel
                                                </AlertDialogCancel>
                                                <Button
                                                    asChild
                                                    variant="destructive"
                                                >
                                                    <AlertDialogAction asChild>
                                                        <Link
                                                            href={route(
                                                                "categories.destroy",
                                                                {
                                                                    category:
                                                                        category.id,
                                                                }
                                                            )}
                                                            method="delete"
                                                        >
                                                            Delete
                                                        </Link>
                                                    </AlertDialogAction>
                                                </Button>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </div>
                            <p className="line-clamp-2 text-sm text-muted-foreground">
                                {category.description}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManageCategories;
