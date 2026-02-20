/**
 * Rich Text Renderer Component
 * Renders Contentful rich text content with custom styling and support for inline/block entries
 */

import {
  documentToReactComponents,
  Options,
} from "@contentful/rich-text-react-renderer";
import { BLOCKS, MARKS, INLINES } from "@contentful/rich-text-types";
import { RichTextNode } from "@/components/types/models";
import Link from "next/link";
import { GenericCta as GenericCtaModel } from "@/components/types/models";
import GenericCta from "./blocks/GenericCta";
import MediaImage from "@/components/contentful/blocks/MediaImage";

interface RichTextRendererProps {
  document: any; // RichTextDocument type
  includes: any;
}

export function extractFootnotesFromRichText(includes: any) {
  // Find all the footnotes referenced in the rich text field, in the order they are referenced.
  // Then create a sorted array of those footnotes to use when rendering the footnotes section at the bottom.
  const footnotes =
    includes?.Entry?.filter(
      (entry) => entry.sys.contentType.sys.id === "footnote",
    ) || [];
  const embeddedFootnoteIds = [];
  const traverseFields = (obj) => {
    if (obj && typeof obj === "object") {
      if (
        obj.nodeType === "embedded-entry-inline" &&
        obj.data?.target?.sys?.contentType?.sys?.id === "footnote" &&
        embeddedFootnoteIds.includes(obj.data.target.sys.id) === false
      ) {
        embeddedFootnoteIds.push(obj.data.target.sys.id);
      }
      for (const key in obj) {
        traverseFields(obj[key]);
      }
    }
  };
  if (includes) {
    traverseFields(includes);
  }
  const sortedFootnotes = embeddedFootnoteIds
    .map((id) => footnotes.find((f) => f.sys.id === id))
    .filter(Boolean);

  return sortedFootnotes;
}

export function renderFootnotesFromRichText(includes: any) {
  const footnotes = extractFootnotesFromRichText(includes);
  if (footnotes.length === 0) return null;

  //Below code needs to be used to render the main copy
  <ol>
    {footnotes.map((footnote, index) => {
      const id = footnote.fields.id
        ? footnote.fields.id
        : `footnote-${index + 1}`;
      return (
        <li key={id} id={id}>
          {documentToReactComponents(
            footnote.fields.body,
            createRenderOptions(includes),
          )}
        </li>
      );
    })}
  </ol>;
}

function buildIncludesMap(includes: any) {
  const assetMap = new Map();
  const entryMap = new Map();

  includes?.Asset?.forEach((asset: any) => {
    assetMap.set(asset.sys.id, asset);
  });

  includes?.Entry?.forEach((entry: any) => {
    entryMap.set(entry.sys.id, entry);
  });

  return { assetMap, entryMap };
}

function createRenderOptions(includes: any): Options {
  const { assetMap, entryMap } = buildIncludesMap(includes);

  const footnotes = extractFootnotesFromRichText(includes);
  return {
    /**
     * Custom rendering options for rich text
     */
    renderNode: {
      // Headings
      [BLOCKS.HEADING_1]: (node, children) => (
        <h1 className="text-4xl font-bold my-6">{children}</h1>
      ),
      [BLOCKS.HEADING_2]: (node, children) => (
        <h2 className="text-3xl font-bold my-5">{children}</h2>
      ),
      [BLOCKS.HEADING_3]: (node, children) => (
        <h3 className="text-2xl font-bold my-4">{children}</h3>
      ),
      [BLOCKS.HEADING_4]: (node, children) => (
        <h4 className="text-xl font-bold my-3">{children}</h4>
      ),
      [BLOCKS.HEADING_5]: (node, children) => (
        <h5 className="text-lg font-bold my-2">{children}</h5>
      ),
      [BLOCKS.HEADING_6]: (node, children) => (
        <h6 className="text-base font-bold my-2">{children}</h6>
      ),

      // Paragraphs
      [BLOCKS.PARAGRAPH]: (node, children) => (
        <p className="my-4 leading-relaxed text-gray-700">{children}</p>
      ),

      // Lists
      [BLOCKS.UL_LIST]: (node, children) => (
        <ul className="list-disc my-4 ml-4 space-y-2">{children}</ul>
      ),
      [BLOCKS.OL_LIST]: (node, children) => (
        <ol className="list-decimal my-4 ml-4 space-y-2">{children}</ol>
      ),
      [BLOCKS.LIST_ITEM]: (node, children) => (
        <li className="text-gray-700">{children}</li>
      ),

      // Blockquotes
      [BLOCKS.QUOTE]: (node, children) => (
        <blockquote className="border-l-4 border-blue-500 pl-4 my-4 italic text-gray-600">
          {children}
        </blockquote>
      ),

      // Horizontal rule
      [BLOCKS.HR]: () => <hr className="my-8" />,

      [BLOCKS.EMBEDDED_ASSET]: (node: any) => {
        const asset = assetMap.get(node.data.target.sys.id);

        if (!asset) return null;

        const { file, title } = asset.fields;

        if (file.contentType.startsWith("image/")) {
          return (
            <figure className="my-6">
              <img
                src={`https:${file.url}`}
                alt={title}
                className="w-full rounded-lg"
                loading="lazy"
              />
              {title && (
                <figcaption className="text-sm text-gray-600 mt-2">
                  {title}
                </figcaption>
              )}
            </figure>
          );
        }

        if (file.contentType.startsWith("video/")) {
          return (
            <video controls className="w-full my-6 rounded-lg">
              <source src={`https:${file.url}`} type={file.contentType} />
              Your browser does not support the video tag.
            </video>
          );
        }

        return null;
      },

      [BLOCKS.EMBEDDED_ENTRY]: (node: any) => {
        const entry = entryMap.get(node.data.target.sys.id);

        if (!entry) return null;

        // Example: Custom component
        if (entry.sys.contentType.sys.id === "codeBlock") {
          return <pre>{entry.fields.code}</pre>;
        } else if (entry.sys.contentType.sys.id === "mediaImage") {
          // Handle other entry types or return a placeholder
          // return <div className="embedded-entry p-4 bg-gray-100 rounded-lg my-4" />;
          return <MediaImage fields={entry.fields} />;
        }

        return null;
      },

      // INLINE EMBEDS (THIS IS YOUR ISSUE)
      [INLINES.EMBEDDED_ENTRY]: (node: any) => {
        const entry = entryMap.get(node.data.target.sys.id);

        if (!entry) {
          console.warn("Missing inline entry:", node.data.target.sys.id);
          return null;
        }

        // Example: Custom component
        if (entry.sys.contentType.sys.id === "footnote") {
          const footnoteIndex = footnotes.findIndex(
            (footnote) => footnote.sys.id === node.data.target.sys.id,
          );
          const id = node.data.target.fields.id
            ? node.data.target.fields.id
            : `footnote-${footnoteIndex + 1}`;
          return (
            <sup>
              <a href={`#${id}`} id={`ref-${id}`}>
                [{footnoteIndex + 1}]
              </a>
            </sup>
          );
        }

        return (
          <GenericCta
            cta={Array.isArray(entry) ? entry : ([entry] as GenericCtaModel[])}
          />
        );
      },

      // Hyperlinks
      [INLINES.HYPERLINK]: (node, children) => {
        const url = node.data.uri;
        const isInternal = url.startsWith("/");

        if (isInternal) {
          return (
            <Link
              href={url}
              className="text-blue-600 hover:text-blue-800 underline"
            >
              {children}
            </Link>
          );
        }

        return (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            {children}
          </a>
        );
      },

      // Asset links
      [INLINES.ASSET_HYPERLINK]: (node, children) => {
        const asset = node.data.target;
        const { file } = asset.fields;

        return (
          <a
            href={`https:${file.url}`}
            className="text-blue-600 hover:text-blue-800 underline"
            download
          >
            {children}
          </a>
        );
      },

      // Entry links
      [INLINES.ENTRY_HYPERLINK]: (node, children) => {
        // Internal entry links
        return <span className="font-semibold">{children}</span>;
      },
    },

    renderMark: {
      // Bold
      [MARKS.BOLD]: (text) => <strong className="font-bold">{text}</strong>,

      // Italic
      [MARKS.ITALIC]: (text) => <em className="italic">{text}</em>,

      // Underline
      [MARKS.UNDERLINE]: (text) => <u className="underline">{text}</u>,

      // Code
      [MARKS.CODE]: (text) => (
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg my-4 overflow-x-auto">
          <code className="bg-gray-100 px-2 py-1 rounded font-mono text-sm">
            {text}
          </code>
        </pre>
      ),

      // Strikethrough
      [MARKS.STRIKETHROUGH]: (text) => <s className="line-through">{text}</s>,
    },
  };
}

/**
 * Rich Text Renderer Component
 * Renders Contentful rich text with custom styling
 */
export function RichTextRenderer({
  document,
  includes,
}: RichTextRendererProps) {
  if (!document) {
    return null;
  }

  return (
    <div className="rich-text-content">
      {documentToReactComponents(document, createRenderOptions(includes))}
    </div>
  );
}

export default RichTextRenderer;
