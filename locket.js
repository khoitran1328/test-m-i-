const $ = new Env('LocketAllInOne');

function handleRevenueCat() {
    let body = $response.body;
    if (!body) return $done({});
    try {
        let obj = JSON.parse(body);
        if (obj.subscriber) {
            obj.subscriber.entitlements = {
                "Gold": { "expires_date": "2099-12-31T23:59:59Z" },
                "premium": { "expires_date": "2099-12-31T23:59:59Z" }
            };
        }
        $done({ body: JSON.stringify(obj) });
    } catch (e) { $done({}); }
}

function handleFirebase() {
    let body = $response.body;
    if (!body) return $done({});
    try {
        let obj = JSON.parse(body);
        if (obj.entries) {
            obj.entries = obj.entries.map(entry => {
                if (entry.key.includes('video') || entry.key.includes('duration')) entry.value = "90";
                if (entry.key.includes('upload') || entry.key.includes('gallery')) entry.value = "true";
                if (entry.key.includes('dazz') || entry.key.includes('widget') || entry.key.includes('gold') || entry.key.includes('premium')) {
                    entry.value = "true";
                }
                return entry;
            });
        }
        $done({ body: JSON.stringify(obj) });
    } catch (e) { $done({}); }
}

if ($request.url.includes("api.revenuecat.com")) { handleRevenueCat(); }
else if ($request.url.includes("firebaseremoteconfig")) { handleFirebase(); }
else { $done({}); }

function Env(name) { return { done: o => $done(o) }; }
