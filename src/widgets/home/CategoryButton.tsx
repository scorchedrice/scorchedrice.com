import * as React from "react";
import {categoryPageUrl, type CategoryType} from "@/shared/const/categoryUrl";
import {Link} from "gatsby";
import {Button} from "@/components/ui/button";
import clsx from "clsx";

export default function CategoryButton({categoryName, active}: {categoryName: CategoryType; active: boolean}) {
  return (
    <Link to={categoryPageUrl(categoryName, 1)}>
      <Button
        className={clsx(
          "bg-transparent border-none shadow-none h-auto text-base font-normal transition text-black dark:text-gray-300 hover:bg-transparent",
          active && "underline underline-offset-4"
        )}
      >
        {categoryName}
      </Button>
    </Link>
  )
}