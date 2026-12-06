# Software Services – Project Inquiry Form

A responsive, static customer inquiry form designed for GitHub Pages.

## Included
- Multi-select service categories (website, software, mobile app, QA/testing, licences, support, IT/cloud and other)
- Project description, platform, project stage, budget, timeline and reference links
- Conditional testing questions when Software testing / QA is selected
- Customer contact details and consent checkbox
- Responsive layout for phones and desktops

## Configure the recipient email
1. Open `script.js`.
2. Replace `YOUR_EMAIL@example.com` with the email address where you want to receive inquiries.
3. Commit the change to GitHub.

**How submissions work:** this static version prepares an email using the customer's default email application (`mailto:`). The customer must press Send in that email app. GitHub Pages does not process or store form submissions by itself. For automatic online submissions without opening an email app, connect a form backend such as Formspree or a custom API.

## Publish on GitHub Pages
1. Create a new public GitHub repository, for example `software-service-inquiry`.
2. Upload `index.html`, `style.css`, `script.js`, and this README to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to deploy. Your website URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/software-service-inquiry/`

No build tools or dependencies are required.
