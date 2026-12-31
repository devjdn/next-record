<script lang="ts">
    import { cn, type WithElementRef } from "#lib/utils.js";
    import type {
        HTMLInputAttributes,
        HTMLInputTypeAttribute,
    } from "svelte/elements";
    type InputType = Exclude<HTMLInputTypeAttribute, "file">;
    type Props = WithElementRef<
        Omit<HTMLInputAttributes, "type"> &
            (
                | { type: "file"; files?: FileList | null }
                | { type?: InputType; files?: undefined }
            )
    >;
    let {
        ref = $bindable(null),
        value = $bindable(),
        type,
        files = $bindable(),
        class: className,
        "data-slot": dataSlot = "input",
        ...restProps
    }: Props = $props();

    const inputClasses =
        "h-9 w-full min-w-0 rounded-md border border-control-border bg-transparent px-2.5 py-1 text-base md:text-sm placeholder:text-muted-foreground hover:border-muted-foreground focus:border-foreground focus:outline-1 focus:outline-foreground aria-invalid:border-destructive-foreground aria-invalid:focus:outline-destructive-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50";
</script>

{#if type === "file"}
    <input
        bind:this={ref}
        data-slot={dataSlot}
        class={cn(inputClasses, className)}
        type="file"
        bind:files
        bind:value
        {...restProps}
    />
{:else}
    <input
        bind:this={ref}
        data-slot={dataSlot}
        class={cn(inputClasses, className)}
        {type}
        bind:value
        {...restProps}
    />
{/if}
