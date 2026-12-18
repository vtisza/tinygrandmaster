# tinygrandmaster

## Play on GitHub Pages

The static site in [`docs/`](docs/index.html) bundles the CNN CAPL 500k
checkpoint, which leads the recorded head-to-head matches in
[the experiment report](docs/experiments.md#gameplay). A browser worker runs the
model locally and chooses the highest-scoring legal move. Visitors can play as
either color.

Push the files to your publishing branch. In the repository's **Settings →
Pages**, select **Deploy from a branch**, choose that branch and **/docs**, then
save. Open the site URL shown in Pages. See
[GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Preview locally with `python3 -m http.server 8000 --directory docs` and open
`http://localhost:8000/`.

To refresh the model with another CNN CAPL checkpoint, run
`uv run python scripts/export-pages-model.py runs/MY_RUN/best.pt` from the
repository root. Publish the updated `docs/model.json` and the binary it
references. The site bundles chess.js 1.4.0 with its license in `docs/vendor/`.
