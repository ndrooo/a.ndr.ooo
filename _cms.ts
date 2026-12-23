import create from "@lumeland/cms";

const cms = create();

cms.collection("posts", "src:posts/*.md", ["title: text", "content: markdown"]);

export default cms;
