<script lang="ts">
    import { Button } from "#lib/components/ui/button/index.ts";
    import Upload from "@lucide/svelte/icons/upload";
    import Plug from "@lucide/svelte/icons/plug";
    import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
    import Ellipsis from "@lucide/svelte/icons/ellipsis";
</script>

<!-- <section class="content-width flex flex-col py-section-padding">
    <span class="display-text">Getting Started</span>
    <span class="display-text text-muted-foreground">
        Find your Next Record.
    </span>
</section> -->

<section class="page-grid content-width py-section-padding">
    <div class="col-span-full">
        <h2
            class="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight"
        >
            Recent Additions
        </h2>
    </div>
    <div class="col-span-full">
        <ul class="recent-additions-grid">
            <li class="flex flex-col gap-3">
                <div class="aspect-square rounded-lg bg-secondary"></div>

                <div class="grid grid-cols-[1fr_auto] gap-3">
                    <div>
                        <small class="text-muted-foreground">2x LP</small>

                        <p class="text-medium">Songs in the Key of Life</p>
                        <p class="text-medium text-muted-foreground">
                            Stevie Wonder
                        </p>
                    </div>
                    <Button variant="ghost" size="icon">
                        <Ellipsis />
                    </Button>
                </div>
            </li>
            <li class="flex flex-col gap-3">
                <div class="aspect-square rounded-lg bg-secondary"></div>

                <div class="grid grid-cols-[1fr_auto] gap-3">
                    <div>
                        <small class="text-muted-foreground">LP</small>

                        <p class="text-medium">In a Silent Way</p>
                        <p class="text-medium text-muted-foreground">
                            Miles Davis
                        </p>
                    </div>
                    <Button variant="ghost" size="icon">
                        <Ellipsis />
                    </Button>
                </div>
            </li>
            <li class="flex flex-col gap-3">
                <div class="aspect-square rounded-lg bg-secondary"></div>

                <div class="grid grid-cols-[1fr_auto] gap-3">
                    <div>
                        <small class="text-muted-foreground">LP</small>
                        <p class="text-medium">Dawn FM</p>
                        <p class="text-medium text-muted-foreground">
                            The Weeknd
                        </p>
                    </div>
                    <Button variant="ghost" size="icon">
                        <Ellipsis />
                    </Button>
                </div>
            </li>
        </ul>
    </div>
</section>

<section class="page-grid content-width py-section-padding">
    <div class="col-span-full">
        <h2
            class="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight"
        >
            Collection Insights
        </h2>
    </div>
</section>

<section class="page-grid content-width py-section-padding">
    <div class="col-span-full">
        <h2
            class="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight"
        >
            Representation
        </h2>
    </div>
</section>

<!-- <section class="page-grid content-width py-section-padding">
    <div class="col-span-full">
        <h2
            class="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight"
        >
            Import Your Collection
        </h2>
    </div>
    <article
        class="col-span-full md:col-span-4 lg:col-span-6 bg-muted rounded-lg p-section-padding flex flex-col gap-[calc(var(--grid-gap)*2)]"
    >
        <div class="space-y-3 flex-1">
            <h3
                class="text-lg sm:text-xl md:text-2xl font-medium tracking-tight"
            >
                Discogs
            </h3>
            <p class="max-w-prose leading-snug text-muted-foreground">
                You can opt to import your collection from Discogs. The only
                data stored from your Discogs collection is the releases; no
                personal data relating to your account.
            </p>
        </div>

        <Button size="lg" class="rounded-full w-fit">
            <Plug />
            Import from Discogs
        </Button>
    </article>
    <article
        class="col-span-full md:col-span-4 md:col-start-5 lg:col-span-6 lg:col-start-7 bg-muted rounded-lg p-section-padding flex flex-col gap-[calc(var(--grid-gap)*2)]"
    >
        <div class="space-y-3 flex-1">
            <h3
                class="text-lg sm:text-xl md:text-2xl font-medium tracking-tight"
            >
                Upload a file
            </h3>
            <p class="max-w-prose leading-snug text-muted-foreground">
                If you don't have a Discogs account, or don't want us to store
                your collection from there, you can choose to upload your
                collection via a CSV or JSON file. You will need to manage your
                collection directly in Next Record.
            </p>
        </div>

        <Button size="lg" variant="secondary" class="rounded-full w-fit">
            <Upload />
            Import from Files
        </Button>
    </article>
</section> -->

<style>
    @reference "./layout.css";

    .display-text {
        @apply text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold tracking-tight;
    }

    .recent-additions-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
    }

    @media (max-width: 767px) {
        .recent-additions-grid {
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: 80%;
            grid-template-columns: unset;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
        }

        .recent-additions-grid > * {
            scroll-snap-align: start;
        }
    }
</style>
