---
id: q4bg52dkk5
title: "Walk through a RAG system end to end."
---

- A RAG system works in two major phases:
  1. Indexing phase: Prepare documents and store them in a searchable database.
  2. Retrieval and generation phase: Retrieve relevant information when a user asks a question and use it to generate an answer.

![](./images/image-401dedb8.png)

- **Indexing phase (Offline):** This phase prepares the knowledge base before users ask questions.
  - **Step 1: Document ingestion:** 
    - Collect data from different sources.
    - A document loader extracts text from these sources.
  - **Step 2: Text cleaning and preprocessing:** 
    - Remove unnecessary whitespace.
    - Remove duplicate content.
    - Preserve useful formatting and metadata.
  - **Step 3: Chunking:** 
    - Split large documents into smaller pieces called chunks.
    - Because embedding an entire document can make retrieval less precise.
    - Smaller chunks allow the system to retrieve specific information.
    - Chunk overlap means repeating a small portion of text between consecutive chunks while splitting a document. Important information or context can fall at the boundary between two chunks. Chunk overlap helps preserve that context and reduces the chance of losing important information during retrieval. Too little overlap can lose the context, too much overlap creates redundant chunks, increasing storage and retrieval cost.
    - **Chunking Strategies**
      - **Fixed-Size Chunking:** 
        - Splits text into chunks of a fixed number of characters or tokens.
        - Simple and fast to implement.
        - Problem: It can break sentences or paragraphs in the middle.
      - **Overlapping Chunking:** 
        - Creates chunks with some shared content between consecutive chunks.
        - Helps preserve context across chunk boundaries.
        - Problem: Creates duplicate content and increases storage.
      - **Recursive Character Chunking:** 
        - Splits text using separators.
        - Typically tries:
          1. Paragraphs (`\n\n`)
          2. Lines (`\n`)
          3. Sentences
          4. Words
          5. Characters
        - Tries to preserve meaningful text boundaries.
      - **Sentence-Based Chunking:** 
        - Splits documents into complete sentences.
        - Useful when sentence-level meaning is important.
      - **Semantic Chunking:**
        - Splits documents based on the meaning of the content rather than fixed size.
        - Uses embeddings or semantic similarity to identify topic changes.
        - Keeps related sentences together.
        - Produces more meaningful chunks but can be computationally expensive.
      - **Document / Structure-Based Chunking:**
        - Splits documents using their existing structure, such as:
          - Headings
          - Subheadings
          - Sections
          - Paragraphs
          - Tables
        - Preserves the logical organization of documents.
        - Particularly useful for PDFs, technical documentation, and research papers.
      - **Parent-Child Chunking**
        - Creates large parent chunks and smaller child chunks.
        - Retrieves smaller child chunks but can return the larger parent context to the LLM.
        - Helps balance retrieval precision and contextual completeness.

<!-- -->

- **Step 4: Generate embeddings**
  - Embeddings are numerical representations of text that capture its semantic meaning.
  - In RAG, embeddings convert text chunks and user queries into vectors so that we can compare their meaning and find the relevant information.
  - The original text is usually stored as metadata/payload alongside the vector, while the vector is used for similarity search.
  - How do we measure similarity?
    - Cosine similarity
    - Dot product
    - Euclidean distance

<!-- -->

- **Step 5: Store in a vector database**
  - Vectors are stored in a vector database because traditional databases cannot efficiently search or rank numeric data at scale.
  - In RAG, it allows us to find document chunks that are semantically similar to the user's query.
  - The database usually stores:
    - Vector → embedding
    - Original text / chunk → the actual content
    - Metadata → information like document name, page number or section.
  - Vectors are stored in databases such as ChromaDB, FAISS and Qdrant.

**Retrieval and generation phase (Online)**

- Retrieval is the process of finding the most relevant information from the knowledge base based on the user's query.
- Common retrieval approaches
- **Vector / Semantic Search** 
  - Semantic search looks for meaning, not just exact words.
  - The query is converted into an embedding and the system finds chunks whose embeddings are closest to the query embedding.
  - It calculates the mathematical distance between two vectors to see how close their meanings are.
  - Common similarity/distance metrics 
    - Cosine Similarity: Measures the angle between two vectors.
    - Dot Product: Measures the product of corresponding vector dimensions.
    - Euclidean Distance: Measures the geometric distance between two vectors.
- Keyword Search
  - Keyword search looks for exact words appearing in the documents.
  - Excellent for exact names and Specific keywords
- **Hybrid Search** 
  - Hybrid search combines keyword search + vector/semantic search.
  - Advantage: 
    - Exact matching + semantic understanding
    - Often more robust than using only one retrieval method
  - Disadvantage
    - More complex
    - More computationally expensive

<!-- -->

- **Reranking**
  - Reranking is a second-stage retrieval process that takes the initially retrieved documents and reorders them based on how relevant they are to the user's query.
  - It improves retrieval precision and reduces irrelevant context.
- **Advanced Retrieval**
- **Top-K Retrieval** 
  - Top-K simply means Retrieve the K most relevant documents/chunks for a query.
- **Metadata Filtering**
  - Metadata filtering allows you to apply specific conditions like date, category, author and department to retrieve the most contextually relevant results.
  - This is especially useful when working with large, heterogeneous datasets where documents share similar content but differ in key attributes such as source or time period.

At last, LLM takes the user's query + retrieved context and generates the final answer. 
