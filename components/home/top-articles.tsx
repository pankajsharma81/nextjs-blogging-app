import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

function TopArticles() {

    return (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            <Card
                className={cn(
                    "group relative overflow-hidden transition-all hover:scale-[1.02]",
                    "border border-gray-200/50 dark:border-white/10",
                    "bg-white/50 dark:bg-gray-900/50 backdrop-blur-lg"
                )}
            >
                <div className="p-6">
                    <Link href={`/articles/${1234}`}>
                        {/* Image Container */}
                        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl">
                            <Image
                                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmxvZ3xlbnwwfHwwfHx8MA%3D%3D"
                                alt="blog article"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Author Info */}
                        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="" />
                                <AvatarFallback>
                                    PS
                                </AvatarFallback>
                            </Avatar>
                            <span>Pankaj Sharma</span>
                        </div>

                        {/* Article Title */}
                        <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                            How to master NextJS in 1 Day
                        </h3>
                        {/* Category */}
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Web Development
                        </p>

                        {/* Article Meta Info */}
                        <div className="mt-6 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                            <span>25 Aug</span>
                            <span>{12} min to read</span>
                        </div>
                    </Link>
                </div>
            </Card>

        </div>
    );
}

export default TopArticles;