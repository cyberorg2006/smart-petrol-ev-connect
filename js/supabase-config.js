window.SMART_PETROL_SUPABASE_CONFIG = Object.freeze({
    url: 'https://onplccehtxdakbsaruip.supabase.co',
    publishableKey: 'sb_publishable_hn3bH-xupFzYs9_IgYf4og_gPhtSCWq'
});

(function () {
    var config = window.SMART_PETROL_SUPABASE_CONFIG;
    var sdk = window.supabase;

    if (!sdk || typeof sdk.createClient !== 'function') {
        console.error('Supabase JS v2 did not load; cloud authentication is unavailable.');
        return;
    }

    if (!config || !config.url || !config.publishableKey) {
        console.error('Supabase configuration is incomplete; cloud authentication is unavailable.');
        return;
    }

    var client;
    try {
        client = sdk.createClient(config.url, config.publishableKey);
    } catch (error) {
        console.error('Supabase client initialization failed; the site will continue without cloud authentication.', error);
        return;
    }

    window.smartPetrolSupabase = client;
    window.smartPetrolSupabaseAuthReady = (async function () {
        var sessionResult = await client.auth.getSession();
        if (sessionResult.error) {
            throw sessionResult.error;
        }

        if (sessionResult.data.session) {
            return sessionResult.data.session;
        }

        var signInResult = await client.auth.signInAnonymously();
        if (signInResult.error) {
            throw signInResult.error;
        }
        if (!signInResult.data.session) {
            throw new Error('Supabase anonymous sign-in completed without a session.');
        }

        return signInResult.data.session;
    })();

    window.smartPetrolSupabaseAuthReady.catch(function (error) {
        console.error('Supabase anonymous authentication failed; existing site functionality remains available.', error);
    });
})();
