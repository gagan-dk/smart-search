const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Helper to generate mock web results
const generateMockWebResults = (query) => {
    const sources = [
        { name: 'Web (Google)', urlPrefix: 'https://www.google.com/search?q=' },
        { name: 'Web (Bing)', urlPrefix: 'https://www.bing.com/search?q=' },
        { name: 'Web (Yahoo)', urlPrefix: 'https://search.yahoo.com/search?p=' },
        { name: 'Web (DuckDuckGo)', urlPrefix: 'https://duckduckgo.com/?q=' },
        { name: 'Web (Ecosia)', urlPrefix: 'https://www.ecosia.org/search?q=' },
        { name: 'Web (Reddit)', urlPrefix: 'https://www.reddit.com/search/?q=' }
    ];

    // Shuffle so the order changes every time, but they always get all sources
    const shuffled = sources.sort(() => 0.5 - Math.random());

    return shuffled.map((source, index) => ({
        title: `${query} - Official Site and Information`,
        snippet: `Find the latest information, news, and history about ${query}. This is a simulated search result from ${source.name} providing relevant details.`,
        source: source.name,
        url: `${source.urlPrefix}${encodeURIComponent(query)}`
    }));
};

app.get('/search', async (req, res) => {
    const query = req.query.q;

    if (!query) {
        return res.status(400).json({ error: 'Query parameter "q" is required' });
    }

    try {
        const results = [];
        let wikiSummaryText = "";

        // 1. Fetch from Wikipedia API
        try {
            const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
            const wikiRes = await axios.get(wikiUrl);

            if (wikiRes.data && wikiRes.data.title && wikiRes.data.extract) {
                wikiSummaryText = wikiRes.data.extract;
                results.push({
                    title: wikiRes.data.title,
                    snippet: wikiRes.data.extract.length > 200 ? wikiRes.data.extract.substring(0, 200) + '...' : wikiRes.data.extract,
                    fullExtract: wikiRes.data.extract,
                    source: 'Wikipedia',
                    url: wikiRes.data.content_urls ? wikiRes.data.content_urls.desktop.page : `https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`
                });
            }
        } catch (wikiError) {
            console.error("Wikipedia API fetch error or page not found:", wikiError.message);
            // It's okay to proceed if wikipedia fails (e.g. 404 not found)
        }

        // 2. Mock Search API
        const mockWebResults = generateMockWebResults(query);
        results.push(...mockWebResults);

        // 3. Simple Summarization
        let summary = "";
        if (wikiSummaryText) {
            const sentences = wikiSummaryText.split('. ');
            summary = sentences.slice(0, 2).join('. ') + (sentences.length > 2 ? '.' : '');
        } else {
            summary = `Various sources indicate that ${query} is a widely searched topic across multiple web engines.`;
        }
        summary += ` Information consolidated from Wikipedia and ${mockWebResults.length} web search engines.`;

        res.json({
            summary,
            results
        });

    } catch (error) {
        console.error("Search endpoint error:", error);
        res.status(500).json({ error: 'An error occurred while fetching search results' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
