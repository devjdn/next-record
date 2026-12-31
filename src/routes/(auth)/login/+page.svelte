<script lang="ts">
    import { login } from "./login.remote";
    import { Input } from "#lib/components/ui/input/index.ts";
    import { Button } from "#lib/components/ui/button/index.ts";
</script>

<svelte:head>
    <title>Login to Next Record</title>
</svelte:head>

<section class="content-width py-section-padding">
    <h1
        class="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-center"
    >
        Welcome back to Next Record
    </h1>
</section>

<section class="page-grid content-width py-section-padding">
    <form
        {...login}
        class="col-span-full max-w-sm w-full mx-auto flex flex-col items-stretch gap-3"
    >
        <div>
            <label for="email">Email</label>
            <Input
                {...login.fields.email.as("email")}
                id="email"
                placeholder="Email"
                autocomplete="email"
            />
        </div>
        <div>
            <label for="password">Password</label>
            <Input
                {...login.fields._password.as("password")}
                id="password"
                placeholder="Enter your password"
                autocomplete="current-password"
            />
        </div>

        {#each login.fields.allIssues() ?? [] as issue, i (i)}
            <p class="text-destructive">{issue.message}</p>
        {/each}

        <Button class="w-fit mx-auto" type="submit">Log In</Button>
    </form>
</section>
