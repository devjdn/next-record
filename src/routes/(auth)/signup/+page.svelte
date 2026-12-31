<script lang="ts">
    import { signup } from "./signup.remote";
    import { Input } from "#lib/components/ui/input/index.ts";
    import { Button } from "#lib/components/ui/button/index.ts";
</script>

<svelte:head>
    <title>Sign Up to Next Record</title>
</svelte:head>

<section class="content-width py-section-padding">
    <h1
        class="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-center"
    >
        Sign up to Next Record
    </h1>
</section>

<section class="page-grid content-width py-section-padding">
    <form
        {...signup}
        class="col-span-full max-w-sm w-full mx-auto flex flex-col items-stretch gap-3"
    >
        <div>
            <label for="name">Name</label>
            <Input
                {...signup.fields.name.as("text")}
                id="name"
                placeholder="Name"
                autocomplete="name"
            />
        </div>
        <div>
            <label for="email">Email</label>
            <Input
                {...signup.fields.email.as("email")}
                id="email"
                placeholder="Email"
                autocomplete="email"
            />
        </div>
        <div>
            <label for="password">Password</label>
            <Input
                {...signup.fields._password.as("password")}
                id="password"
                placeholder="Enter a password"
                autocomplete="new-password"
            />
        </div>

        {#each signup.fields.allIssues() ?? [] as issue, i (i)}
            <p class="text-destructive">{issue.message}</p>
        {/each}

        <Button class="w-fit mx-auto" type="submit">Sign Up</Button>
    </form>
</section>
