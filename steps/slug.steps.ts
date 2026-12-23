import { Given, When, Then } from "@slopkit/hunt";
import { slugify } from "../src/slug.js";

Given("the title {string}", (ctx, title: string) => {
  ctx.state.title = title;
});

When("I slugify it", (ctx) => {
  ctx.state.slug = slugify(ctx.state.title as string);
});

When("I slugify it with a maximum length of {int}", (ctx, maxLength: number) => {
  ctx.state.slug = slugify(ctx.state.title as string, { maxLength });
});

Then("the slug is {string}", async (ctx, expected: string) => {
  const actual = ctx.state.slug as string;
  if (actual !== expected) {
    throw new Error(`expected slug "${expected}", got "${actual}"`);
  }
  await ctx.expect(actual).toMatchSnapshot();
});
