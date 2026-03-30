# Deploying FlowGuard AI to AWS

This guide provides three options for deploying your FlowGuard AI application to AWS.

## Option 1: AWS Amplify (Recommended for SPAs)
AWS Amplify is the easiest way to host a React/Vite application. It handles the build, deployment, and hosting automatically.

1.  **Push your code to a Git repository** (GitHub, GitLab, or Bitbucket).
2.  **Log in to the AWS Management Console** and go to **AWS Amplify**.
3.  Click **New App** > **Host web app**.
4.  Connect your Git repository.
5.  Amplify will automatically detect the Vite build settings:
    *   **Build command:** `npm run build`
    *   **Output directory:** `dist`
6.  **Environment Variables:** In the Amplify console, go to **App settings** > **Environment variables** and add:
    *   `GEMINI_API_KEY`: Your Google Gemini API Key.
7.  Click **Save and deploy**.

---

## Option 2: AWS App Runner (Containerized)
Use this option if you want to run your application in a container using the provided `Dockerfile`.

1.  **Push your code to a Git repository**.
2.  Go to **AWS App Runner** in the AWS Console.
3.  Click **Create service**.
4.  Select **Source code repository**.
5.  Connect your repository and select the branch.
6.  **Configuration:**
    *   **Runtime:** `Node.js 20` (or select **Dockerfile** if you want to use the custom one).
    *   **Build command:** `npm install && npm run build`
    *   **Start command:** `npm run preview -- --port 8080 --host 0.0.0.0` (or use the Nginx container).
7.  **Environment Variables:** Add `GEMINI_API_KEY`.
8.  Click **Create and deploy**.

---

## Option 3: AWS S3 + CloudFront (Static Hosting)
The most cost-effective way for static sites.

1.  **Build your app locally:** `npm run build`.
2.  **Create an S3 bucket** in the AWS Console.
3.  **Upload the contents of the `dist` folder** to the S3 bucket.
4.  **Configure S3 for static website hosting** (under the **Properties** tab).
5.  **Create a CloudFront distribution** and point it to your S3 bucket for better performance and HTTPS support.
6.  **Note:** Since this is a static build, the `GEMINI_API_KEY` must be present during the build process (e.g., in your CI/CD pipeline).

---

## Important Note on API Keys
Your application uses the `GEMINI_API_KEY`. Ensure this is set in your deployment environment. For static deployments (S3/CloudFront), the key is embedded in the build artifacts, so ensure your build environment has access to it.
