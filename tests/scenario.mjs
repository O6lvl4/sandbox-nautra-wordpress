// What the application itself says at a path in each language.
export const speaks = { path: '/wp-admin/edit.php', en: 'Add Post', ja: '投稿を追加', zh: '文章' };

// The admin of WordPress asks for a transition between pages that the next page declines.
export const harmless = /ViewTransition opt-in disabled/;

export default async ({ app, page, step }) => {
  const visit = async path => {
    await page.locator('#path').fill(path);
    await page.locator('#path').press('Enter');
  };
  await step('the front page shows the first post', () => app.getByText('Hello world!').first().waitFor());
  await step('demo logs in', async () => {
    await visit('/wp-login.php');
    await app.locator('#user_login').fill('demo');
    await app.locator('#user_pass').fill('demo');
    await app.locator('#wp-submit').click();
    await app.locator('#wpadminbar').waitFor({ timeout: 60000 });
  });
  await step('a post is written with quick draft', async () => {
    await app.locator('#quick-press #title').fill('WordPress in a tab');
    await app.locator('#quick-press #content').fill('PHP and SQLite are in this tab too.');
    await app.locator('#save-post').click();
    await app.locator('.drafts').getByText('WordPress in a tab').waitFor({ timeout: 60000 });
  });
  await step('the editor opens', async () => {
    await visit('/wp-admin/post-new.php');
    await app.getByRole('dialog').getByRole('button', { name: 'Close' }).click({ timeout: 60000 });
  });
  await step('a post is published', async () => {
    const canvas = app.frameLocator('iframe[name="editor-canvas"]');
    await canvas.getByRole('textbox', { name: 'Add title' }).fill('Published from a tab');
    await app.getByRole('button', { name: 'Publish', exact: true }).click();
    await app.getByLabel('Editor publish').getByRole('button', { name: 'Publish', exact: true }).click();
    await app.getByText('is now live').waitFor({ timeout: 60000 });
  });
  await step('the front page shows it', async () => {
    await visit('/');
    await app.locator('body.home').getByRole('link', { name: 'Published from a tab', exact: true }).waitFor();
  });
};
