Alpine Fitness • Firebase edition

This is a separate deployment for alpine-fitness-63c67. The existing ChatGPT Site and its history are unchanged. Each Google account starts with a copy of the default workout. No historical data is transferred.

Use the Google account that owns this Firebase project to open Google Cloud Shell. Upload Alpine.zip to the home directory. Run the following command only if this project is dedicated to Alpine. It publishes the default Hosting site and replaces the default Firestore rules. Existing documents are not deleted.

cd ~ && unzip -o Alpine.zip && cd Alpine && firebase deploy --only firestore:rules,hosting --project alpine-fitness-63c67

Use the Hosting URL printed after successful deployment. Open the site in Safari or Chrome. Enable pop-ups for the site if necessary. If Firebase reports auth/unauthorized-domain, check Authentication > Settings > Authorized domains for the deployed hosting hostname.

The owner is the verified Google email named in firestore.rules, taken from the original Alpine owner account. Before first deployment verify it matches the intended Google account. Only share the deployed URL, not the configuration archive.

Smoke test before inviting members
1. Sign in as the owner and open Owner dashboard.
2. Use a different Google account in a private browser. Check that My account appears without owner controls.
3. Mark one set and log steps. Reload on a second device with the same Google account. Check that the owner's planner was unaffected.
4. Suspend the second account. Reload its page and check that access is denied. Restore its access.
5. Pause registration and check a new account cannot create a planner. Resume registration.

The owner manages membership. Planner documents are restricted to their own user through client rules. Google Cloud project administrators can access the underlying database. The Spark plan has usage quotas. Analytics is not loaded.
