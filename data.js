// AP English Prep Hub - Course Data

const subjects = [
    {
        id: 'aplit',
        title: 'AP English Literature',
        description: 'Literary analysis, interpretation, and argumentation through prose and poetry',
        icon: '📚',
        theme: 'aplit-theme',
        units: [
            {
                id: 1,
                title: "Unit 1: Short Fiction I",
                description: "Introduction to character, setting, and narrative perspective",
                questions: [
                    {
                        question: "In literary analysis, what does 'point of view' primarily refer to?",
                        options: [
                            "The author's personal opinions about the subject matter",
                            "The perspective from which a story is narrated",
                            "The physical location where events take place",
                            "The moral lesson the author wants to convey"
                        ],
                        correct: 1,
                        explanation: "Point of view refers to the narrative perspective—who is telling the story and how much they know. Common points of view include first person, third person limited, and third person omniscient."
                    },
                    {
                        question: "A character who remains unchanged throughout a narrative is called:",
                        options: [
                            "A dynamic character",
                            "A round character",
                            "A static character",
                            "A stock character"
                        ],
                        correct: 2,
                        explanation: "A static character does not undergo significant internal change throughout the story, unlike a dynamic character who experiences growth or transformation."
                    },
                    {
                        question: "When an author provides background information about events that occurred before the main narrative, this technique is called:",
                        options: [
                            "Foreshadowing",
                            "Flashback",
                            "In medias res",
                            "Exposition"
                        ],
                        correct: 1,
                        explanation: "A flashback interrupts the chronological sequence to depict events that happened earlier. While exposition also provides background, flashback specifically shows past scenes as they happened."
                    },
                    {
                        question: "Which narrative technique begins a story in the middle of the action?",
                        options: [
                            "Denouement",
                            "Exposition",
                            "In medias res",
                            "Falling action"
                        ],
                        correct: 2,
                        explanation: "In medias res (Latin for 'in the middle of things') is a narrative technique where the story begins at a crucial point in the action rather than at the chronological beginning."
                    },
                    {
                        question: "The term 'unreliable narrator' describes a narrator who:",
                        options: [
                            "Tells the story in third person",
                            "Cannot be fully trusted to present an accurate account",
                            "Changes perspective throughout the narrative",
                            "Speaks directly to the reader"
                        ],
                        correct: 1,
                        explanation: "An unreliable narrator's credibility is compromised, whether due to limited knowledge, personal bias, mental instability, or deliberate deception. Readers must question their account of events."
                    },
                    {
                        question: "In 'The Yellow Wallpaper' by Charlotte Perkins Gilman, the first-person narration primarily serves to:",
                        options: [
                            "Provide objective observations of the setting",
                            "Create distance between the reader and protagonist",
                            "Reveal the narrator's deteriorating mental state",
                            "Establish an omniscient perspective on events"
                        ],
                        correct: 2,
                        explanation: "The first-person narration in 'The Yellow Wallpaper' intimately reveals the narrator's psychological decline, making readers experience her descent into madness from her own perspective."
                    },
                    {
                        question: "A 'foil' character serves what primary function in literature?",
                        options: [
                            "To provide comic relief in tragic narratives",
                            "To contrast with and highlight qualities of another character",
                            "To narrate events from an outside perspective",
                            "To represent the author's viewpoint"
                        ],
                        correct: 1,
                        explanation: "A foil is a character whose contrasting qualities highlight or emphasize the traits of another character, often the protagonist. This contrast helps readers better understand both characters."
                    },
                    {
                        question: "The physical and social environment in which a story takes place is called:",
                        options: [
                            "Atmosphere",
                            "Setting",
                            "Context",
                            "Milieu"
                        ],
                        correct: 1,
                        explanation: "Setting encompasses the time, place, and social circumstances in which the narrative occurs. It includes physical location, historical period, and cultural environment."
                    },
                    {
                        question: "When the setting of a story reflects or influences the emotional state of characters, this technique is called:",
                        options: [
                            "Personification",
                            "Pathetic fallacy",
                            "Symbolism",
                            "Allegory"
                        ],
                        correct: 1,
                        explanation: "Pathetic fallacy is the attribution of human emotions to nature or inanimate objects, often used when the setting mirrors characters' emotional states (e.g., storms during turmoil)."
                    },
                    {
                        question: "Third-person omniscient narration is characterized by:",
                        options: [
                            "A narrator who participates in the story's events",
                            "Access limited to one character's thoughts",
                            "Knowledge of multiple characters' thoughts and feelings",
                            "Direct address to the reader using 'you'"
                        ],
                        correct: 2,
                        explanation: "Third-person omniscient narration features a narrator who knows everything about all characters, including their thoughts, feelings, and motivations, and can move freely between perspectives."
                    }
                ],
                flashcards: [
                    { front: "Point of View", back: "The perspective from which a story is told; includes first person, second person, third person limited, and third person omniscient" },
                    { front: "Static Character", back: "A character who does not change significantly throughout the narrative" },
                    { front: "Dynamic Character", back: "A character who undergoes important internal changes as a result of the story's events" },
                    { front: "Round Character", back: "A complex, fully developed character with multiple personality traits" },
                    { front: "Flat Character", back: "A one-dimensional character with limited traits, often serving a single purpose in the narrative" },
                    { front: "Unreliable Narrator", back: "A narrator whose credibility is compromised, requiring readers to question their account" },
                    { front: "In Medias Res", back: "A narrative technique that begins the story in the middle of the action" },
                    { front: "Flashback", back: "An interruption in the chronological sequence to depict events that occurred earlier" },
                    { front: "Foreshadowing", back: "Hints or clues about events that will occur later in the narrative" },
                    { front: "Foil Character", back: "A character who contrasts with another character to highlight particular qualities" }
                ],
                summary: `
                    <h3>Understanding Short Fiction</h3>
                    <p>Short fiction provides a concentrated narrative experience where every element carries significant weight. Unlike novels, short stories must establish character, setting, conflict, and resolution within limited space, making each word purposeful.</p>

                    <h3>Character Development</h3>
                    <p>Characters in fiction can be categorized in several ways:</p>
                    <ul>
                        <li><span class="key-term">Static vs. Dynamic</span>: Static characters remain unchanged; dynamic characters transform through the narrative</li>
                        <li><span class="key-term">Round vs. Flat</span>: Round characters are complex and multidimensional; flat characters serve limited functions</li>
                        <li><span class="key-term">Protagonist vs. Antagonist</span>: The central character versus the opposing force</li>
                    </ul>

                    <h3>Narrative Perspective</h3>
                    <p>Point of view shapes how readers experience the story:</p>
                    <ul>
                        <li><span class="key-term">First Person</span>: Narrator uses "I" and participates in events (limited to their knowledge)</li>
                        <li><span class="key-term">Third Person Limited</span>: Narrator focuses on one character's perspective</li>
                        <li><span class="key-term">Third Person Omniscient</span>: Narrator knows all characters' thoughts and feelings</li>
                    </ul>

                    <h3>Setting and Atmosphere</h3>
                    <p>Setting encompasses time, place, and social environment. It can function as backdrop, antagonist, or symbol. <span class="key-term">Pathetic fallacy</span> occurs when setting reflects characters' emotional states.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Literature Course and Exam Description; Abrams, M.H. "A Glossary of Literary Terms"; DiYanni, Robert. "Literature: Approaches to Fiction, Poetry, and Drama"</p>
                    </div>
                `
            },
            {
                id: 2,
                title: "Unit 2: Poetry I",
                description: "Introduction to poetic structure, imagery, and figurative language",
                questions: [
                    {
                        question: "A comparison between two unlike things using 'like' or 'as' is called:",
                        options: [
                            "Metaphor",
                            "Simile",
                            "Personification",
                            "Hyperbole"
                        ],
                        correct: 1,
                        explanation: "A simile explicitly compares two unlike things using 'like' or 'as' (e.g., 'My love is like a red, red rose'). A metaphor makes the comparison without these words."
                    },
                    {
                        question: "In poetry, 'meter' refers to:",
                        options: [
                            "The emotional tone of the poem",
                            "The pattern of stressed and unstressed syllables",
                            "The rhyme scheme at the end of lines",
                            "The number of stanzas in the poem"
                        ],
                        correct: 1,
                        explanation: "Meter is the rhythmic pattern created by stressed and unstressed syllables in poetry. Common meters include iambic pentameter (five iambic feet per line)."
                    },
                    {
                        question: "What is iambic pentameter?",
                        options: [
                            "A line with five stressed syllables",
                            "A pattern of five iambs (unstressed-stressed) per line",
                            "A rhyme scheme of ABAB",
                            "A stanza with five lines"
                        ],
                        correct: 1,
                        explanation: "Iambic pentameter consists of five iambs per line, with each iamb containing an unstressed syllable followed by a stressed syllable (da-DUM da-DUM da-DUM da-DUM da-DUM)."
                    },
                    {
                        question: "The repetition of consonant sounds at the beginning of words is called:",
                        options: [
                            "Assonance",
                            "Consonance",
                            "Alliteration",
                            "Onomatopoeia"
                        ],
                        correct: 2,
                        explanation: "Alliteration is the repetition of initial consonant sounds in nearby words (e.g., 'Peter Piper picked a peck'). Consonance is repetition of consonant sounds anywhere in words."
                    },
                    {
                        question: "A 14-line poem with a specific rhyme scheme and meter is called:",
                        options: [
                            "An ode",
                            "A sonnet",
                            "An elegy",
                            "A ballad"
                        ],
                        correct: 1,
                        explanation: "A sonnet is a 14-line poem, typically in iambic pentameter. The two main forms are the Italian (Petrarchan) sonnet and the English (Shakespearean) sonnet, each with distinct rhyme schemes."
                    },
                    {
                        question: "The attitude a speaker takes toward a subject or audience is called:",
                        options: [
                            "Theme",
                            "Mood",
                            "Tone",
                            "Voice"
                        ],
                        correct: 2,
                        explanation: "Tone is the speaker's attitude toward the subject, audience, or self, revealed through word choice, imagery, and style. It differs from mood, which is the emotional atmosphere affecting the reader."
                    },
                    {
                        question: "Giving human qualities to non-human things or abstract ideas is:",
                        options: [
                            "Metaphor",
                            "Apostrophe",
                            "Personification",
                            "Synecdoche"
                        ],
                        correct: 2,
                        explanation: "Personification attributes human characteristics to animals, objects, or abstract concepts (e.g., 'Death, be not proud' gives death human qualities)."
                    },
                    {
                        question: "In Emily Dickinson's 'Because I could not stop for Death,' Death is portrayed as:",
                        options: [
                            "A terrifying monster",
                            "A courteous gentleman caller",
                            "An abstract philosophical concept",
                            "A vengeful spirit"
                        ],
                        correct: 1,
                        explanation: "Dickinson personifies Death as a polite gentleman who kindly stops for the speaker, transforming a fearsome concept into a civil suitor in a carriage ride through life's stages."
                    },
                    {
                        question: "The term 'enjambment' describes:",
                        options: [
                            "A pause at the end of a line",
                            "The continuation of a sentence beyond the line break",
                            "The rhyme at the end of a line",
                            "The meter of the poem"
                        ],
                        correct: 1,
                        explanation: "Enjambment occurs when a sentence or phrase continues past the end of a line without punctuation, creating momentum and connecting ideas across line breaks."
                    },
                    {
                        question: "A caesura is:",
                        options: [
                            "A type of rhyme scheme",
                            "A pause or break within a line of poetry",
                            "The final line of a stanza",
                            "A metaphor extended throughout a poem"
                        ],
                        correct: 1,
                        explanation: "A caesura is a pause within a line of poetry, often indicated by punctuation. It creates rhythm and can emphasize particular words or ideas."
                    }
                ],
                flashcards: [
                    { front: "Simile", back: "A comparison using 'like' or 'as' (e.g., 'My love is like a red, red rose')" },
                    { front: "Metaphor", back: "A direct comparison stating one thing IS another (e.g., 'Life is a journey')" },
                    { front: "Personification", back: "Giving human qualities to non-human things or abstract ideas" },
                    { front: "Iambic Pentameter", back: "A metrical pattern of five iambs (unstressed-stressed syllables) per line" },
                    { front: "Alliteration", back: "Repetition of consonant sounds at the beginning of words" },
                    { front: "Assonance", back: "Repetition of vowel sounds within words" },
                    { front: "Enjambment", back: "The continuation of a sentence beyond a line break without punctuation" },
                    { front: "Caesura", back: "A pause or break within a line of poetry" },
                    { front: "Sonnet", back: "A 14-line poem with specific rhyme scheme and meter" },
                    { front: "Tone", back: "The speaker's attitude toward the subject, audience, or self" }
                ],
                summary: `
                    <h3>Introduction to Poetry</h3>
                    <p>Poetry uses concentrated language to create meaning through sound, rhythm, imagery, and figurative language. Understanding poetic elements helps readers appreciate how form and content work together.</p>

                    <h3>Figurative Language</h3>
                    <p>Poets use figurative language to create vivid comparisons and deeper meanings:</p>
                    <ul>
                        <li><span class="literary-device">Simile</span>: Explicit comparison using "like" or "as"</li>
                        <li><span class="literary-device">Metaphor</span>: Direct comparison stating one thing IS another</li>
                        <li><span class="literary-device">Personification</span>: Attributing human qualities to non-human things</li>
                        <li><span class="literary-device">Hyperbole</span>: Deliberate exaggeration for effect</li>
                    </ul>

                    <h3>Sound Devices</h3>
                    <p>Sound creates rhythm and reinforces meaning:</p>
                    <ul>
                        <li><span class="literary-device">Alliteration</span>: Repetition of initial consonant sounds</li>
                        <li><span class="literary-device">Assonance</span>: Repetition of vowel sounds</li>
                        <li><span class="literary-device">Consonance</span>: Repetition of consonant sounds within or at end of words</li>
                        <li><span class="literary-device">Onomatopoeia</span>: Words that imitate sounds</li>
                    </ul>

                    <h3>Meter and Rhythm</h3>
                    <p><span class="key-term">Meter</span> is the pattern of stressed and unstressed syllables. <span class="key-term">Iambic pentameter</span>—five iambs (da-DUM) per line—is the most common meter in English poetry, used extensively by Shakespeare and Milton.</p>

                    <h3>Structural Elements</h3>
                    <p><span class="key-term">Enjambment</span> continues sentences across line breaks, while <span class="key-term">caesura</span> creates pauses within lines. These techniques control pacing and emphasis.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Literature Course Description; Perrine, Laurence. "Sound and Sense: An Introduction to Poetry"; Poetry Foundation (poetryfoundation.org)</p>
                    </div>
                `
            },
            {
                id: 3,
                title: "Unit 3: Longer Fiction or Drama I",
                description: "Analyzing structure, conflict, and character in novels and plays",
                questions: [
                    {
                        question: "The sequence of events in a narrative is called:",
                        options: [
                            "Theme",
                            "Plot",
                            "Setting",
                            "Conflict"
                        ],
                        correct: 1,
                        explanation: "Plot is the sequence of events in a narrative, typically including exposition, rising action, climax, falling action, and resolution (denouement)."
                    },
                    {
                        question: "The moment of highest tension or turning point in a narrative is the:",
                        options: [
                            "Exposition",
                            "Rising action",
                            "Climax",
                            "Denouement"
                        ],
                        correct: 2,
                        explanation: "The climax is the moment of greatest intensity and the turning point where the central conflict reaches its peak. After the climax, the story moves toward resolution."
                    },
                    {
                        question: "In drama, a long speech by one character, often revealing inner thoughts, is called:",
                        options: [
                            "Dialogue",
                            "Aside",
                            "Soliloquy",
                            "Prologue"
                        ],
                        correct: 2,
                        explanation: "A soliloquy is a dramatic device where a character speaks their thoughts aloud while alone on stage, revealing their inner feelings to the audience but not to other characters."
                    },
                    {
                        question: "An 'aside' in drama is:",
                        options: [
                            "A speech heard only by the audience",
                            "A conversation between two characters",
                            "The introduction to a play",
                            "Stage directions for actors"
                        ],
                        correct: 0,
                        explanation: "An aside is a brief remark by a character intended for the audience but supposedly not heard by other characters on stage. It often reveals a character's true thoughts."
                    },
                    {
                        question: "The term 'tragic flaw' (hamartia) refers to:",
                        options: [
                            "A physical defect in the hero",
                            "A weakness or error in judgment leading to the hero's downfall",
                            "The villain's evil nature",
                            "An unexpected plot twist"
                        ],
                        correct: 1,
                        explanation: "Hamartia, or tragic flaw, is a characteristic that leads to the protagonist's downfall in tragedy. Examples include Macbeth's ambition and Othello's jealousy."
                    },
                    {
                        question: "Catharsis, as defined by Aristotle, refers to:",
                        options: [
                            "The resolution of the plot",
                            "The emotional purging experienced by the audience",
                            "The hero's moment of recognition",
                            "The chorus's commentary on events"
                        ],
                        correct: 1,
                        explanation: "Catharsis is the emotional release or purging that audiences experience through witnessing tragedy, particularly through feelings of pity and fear, leading to emotional renewal."
                    },
                    {
                        question: "A subplot serves to:",
                        options: [
                            "Replace the main plot",
                            "Confuse the reader",
                            "Parallel, contrast with, or enhance the main plot",
                            "Provide historical background"
                        ],
                        correct: 2,
                        explanation: "A subplot is a secondary storyline that runs alongside the main plot. It can mirror, contrast with, or comment on the main narrative, adding depth and complexity."
                    },
                    {
                        question: "In Shakespeare's plays, prose (rather than verse) is typically used for:",
                        options: [
                            "Noble characters in serious moments",
                            "Lower-class characters or comic scenes",
                            "Soliloquies and monologues",
                            "The prologue and epilogue"
                        ],
                        correct: 1,
                        explanation: "Shakespeare generally uses prose for lower-class characters, comic scenes, or characters in states of madness, while verse (especially iambic pentameter) is reserved for noble characters and elevated moments."
                    },
                    {
                        question: "The term 'dramatic irony' describes a situation where:",
                        options: [
                            "A character says the opposite of what they mean",
                            "The audience knows something the characters do not",
                            "Events turn out opposite to expectations",
                            "The setting contrasts with the mood"
                        ],
                        correct: 1,
                        explanation: "Dramatic irony occurs when the audience possesses knowledge that the characters lack, creating tension, suspense, or humor as readers anticipate characters' reactions to the truth."
                    },
                    {
                        question: "The resolution or final outcome of a narrative is called the:",
                        options: [
                            "Climax",
                            "Exposition",
                            "Denouement",
                            "Rising action"
                        ],
                        correct: 2,
                        explanation: "The denouement (French for 'unknotting') is the final part of a narrative where conflicts are resolved and loose ends are tied up, following the climax and falling action."
                    }
                ],
                flashcards: [
                    { front: "Plot", back: "The sequence of events in a narrative: exposition, rising action, climax, falling action, denouement" },
                    { front: "Climax", back: "The moment of highest tension or the turning point in a narrative" },
                    { front: "Denouement", back: "The final resolution where conflicts are resolved and loose ends tied up" },
                    { front: "Soliloquy", back: "A long speech by a character alone on stage, revealing inner thoughts to the audience" },
                    { front: "Aside", back: "A brief remark heard by the audience but supposedly not by other characters" },
                    { front: "Tragic Flaw (Hamartia)", back: "A weakness or error in judgment that leads to the hero's downfall" },
                    { front: "Catharsis", back: "The emotional purging experienced by audiences through pity and fear in tragedy" },
                    { front: "Dramatic Irony", back: "When the audience knows something the characters do not" },
                    { front: "Subplot", back: "A secondary storyline that parallels, contrasts with, or enhances the main plot" },
                    { front: "Anagnorisis", back: "The moment of recognition or discovery, especially in tragedy" }
                ],
                summary: `
                    <h3>Structure in Longer Fiction and Drama</h3>
                    <p>Longer works allow for more complex development of character, theme, and conflict. Understanding structural elements helps readers trace how meaning builds across a narrative.</p>

                    <h3>Plot Structure</h3>
                    <p>Traditional plot follows Freytag's Pyramid:</p>
                    <ul>
                        <li><span class="key-term">Exposition</span>: Introduction of characters, setting, and situation</li>
                        <li><span class="key-term">Rising Action</span>: Complications and conflicts develop</li>
                        <li><span class="key-term">Climax</span>: The turning point or moment of highest tension</li>
                        <li><span class="key-term">Falling Action</span>: Events following the climax</li>
                        <li><span class="key-term">Denouement</span>: Final resolution of conflicts</li>
                    </ul>

                    <h3>Elements of Drama</h3>
                    <p>Drama has unique conventions:</p>
                    <ul>
                        <li><span class="literary-device">Soliloquy</span>: Character speaks thoughts aloud while alone</li>
                        <li><span class="literary-device">Aside</span>: Brief remark to audience, unheard by other characters</li>
                        <li><span class="literary-device">Dramatic Irony</span>: Audience knows what characters do not</li>
                    </ul>

                    <h3>Tragedy and the Tragic Hero</h3>
                    <p>According to Aristotle, tragedy depicts a noble protagonist's fall due to <span class="key-term">hamartia</span> (tragic flaw). The audience experiences <span class="key-term">catharsis</span>—emotional purging through pity and fear. <span class="key-term">Anagnorisis</span> is the hero's moment of recognition.</p>

                    <h3>Subplots and Parallel Structure</h3>
                    <p>Subplots add complexity by mirroring, contrasting with, or commenting on the main plot. In <span class="work-title">King Lear</span>, the Gloucester subplot parallels Lear's story of parental blindness.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>Aristotle. "Poetics"; College Board AP Literature Course Description; Greenblatt, Stephen. "Will in the World: How Shakespeare Became Shakespeare"</p>
                    </div>
                `
            },
            {
                id: 4,
                title: "Unit 4: Short Fiction II",
                description: "Exploring symbolism, theme, and narrative complexity",
                questions: [
                    {
                        question: "A symbol in literature is:",
                        options: [
                            "A character who represents evil",
                            "An object, person, or event that represents something beyond itself",
                            "A direct statement of theme",
                            "A type of metaphor"
                        ],
                        correct: 1,
                        explanation: "A symbol is something concrete (object, person, event) that represents an abstract idea or concept beyond its literal meaning. Symbols gain meaning through context and repetition."
                    },
                    {
                        question: "The central insight or message about life conveyed in a literary work is called:",
                        options: [
                            "Plot",
                            "Motif",
                            "Theme",
                            "Moral"
                        ],
                        correct: 2,
                        explanation: "Theme is the central idea or insight about human nature or life that a literary work conveys. Unlike a moral, theme is not a simple lesson but a complex observation about existence."
                    },
                    {
                        question: "A recurring element (image, idea, or symbol) throughout a work is called:",
                        options: [
                            "Theme",
                            "Motif",
                            "Symbol",
                            "Allusion"
                        ],
                        correct: 1,
                        explanation: "A motif is a recurring element—image, idea, symbol, or phrase—that develops or informs the theme. Water, light/darkness, and journeys are common motifs in literature."
                    },
                    {
                        question: "An indirect reference to another literary work, person, or event is called:",
                        options: [
                            "Metaphor",
                            "Allusion",
                            "Allegory",
                            "Analogy"
                        ],
                        correct: 1,
                        explanation: "An allusion is an indirect reference to something outside the text—another work, historical event, mythology, or cultural knowledge—that enriches meaning for readers who recognize it."
                    },
                    {
                        question: "In Nathaniel Hawthorne's 'Young Goodman Brown,' the forest primarily symbolizes:",
                        options: [
                            "Safety and home",
                            "Sin, temptation, and the unknown",
                            "Civilization and order",
                            "Religious faith"
                        ],
                        correct: 1,
                        explanation: "In Hawthorne's story, the forest represents the moral wilderness, sin, and temptation—a place outside Puritan society's rules where darker human impulses emerge."
                    },
                    {
                        question: "Stream of consciousness narrative technique:",
                        options: [
                            "Presents events in strict chronological order",
                            "Uses multiple narrators telling the same story",
                            "Attempts to replicate the flow of thoughts and feelings",
                            "Relies entirely on dialogue"
                        ],
                        correct: 2,
                        explanation: "Stream of consciousness attempts to capture the continuous flow of a character's thoughts, sensations, and feelings, often with minimal structure and free association."
                    },
                    {
                        question: "When events in a story mean the opposite of what is expected, this is called:",
                        options: [
                            "Verbal irony",
                            "Dramatic irony",
                            "Situational irony",
                            "Cosmic irony"
                        ],
                        correct: 2,
                        explanation: "Situational irony occurs when outcomes contradict expectations. In 'The Gift of the Magi,' both characters sacrifice their treasures for gifts that become useless."
                    },
                    {
                        question: "A story in which characters and events represent abstract ideas or moral qualities is called:",
                        options: [
                            "Fable",
                            "Parable",
                            "Allegory",
                            "Myth"
                        ],
                        correct: 2,
                        explanation: "An allegory is an extended narrative where characters, settings, and events systematically represent abstract ideas. Orwell's 'Animal Farm' is an allegory for the Russian Revolution."
                    },
                    {
                        question: "The term 'epiphany' in fiction refers to:",
                        options: [
                            "The story's climax",
                            "A character's sudden moment of insight or revelation",
                            "The resolution of conflict",
                            "A flashback scene"
                        ],
                        correct: 1,
                        explanation: "An epiphany is a sudden moment of profound realization or insight, often transforming a character's understanding. James Joyce famously used this technique in 'Dubliners.'"
                    },
                    {
                        question: "Ambiguity in literature serves to:",
                        options: [
                            "Confuse readers and obscure meaning",
                            "Allow multiple valid interpretations and deeper engagement",
                            "Indicate the author's uncertainty",
                            "Make the text easier to understand"
                        ],
                        correct: 1,
                        explanation: "Literary ambiguity invites multiple interpretations, encouraging readers to engage more deeply with the text. Rather than a flaw, it often reflects the complexity of human experience."
                    }
                ],
                flashcards: [
                    { front: "Symbol", back: "An object, person, or event that represents something beyond its literal meaning" },
                    { front: "Theme", back: "The central insight or message about life conveyed in a literary work" },
                    { front: "Motif", back: "A recurring element (image, idea, symbol) that develops or informs the theme" },
                    { front: "Allusion", back: "An indirect reference to another literary work, person, or event" },
                    { front: "Allegory", back: "A narrative where characters and events systematically represent abstract ideas" },
                    { front: "Epiphany", back: "A character's sudden moment of profound insight or revelation" },
                    { front: "Stream of Consciousness", back: "Narrative technique replicating the continuous flow of thoughts and feelings" },
                    { front: "Situational Irony", back: "When events or outcomes contradict what is expected" },
                    { front: "Ambiguity", back: "Quality allowing multiple valid interpretations of a text" },
                    { front: "Subtext", back: "The underlying meaning beneath the surface of dialogue or action" }
                ],
                summary: `
                    <h3>Symbolism and Theme</h3>
                    <p><span class="key-term">Symbols</span> are concrete elements that represent abstract ideas. They acquire meaning through context, repetition, and cultural associations. <span class="key-term">Theme</span> is the central insight about human experience that emerges from the work as a whole.</p>

                    <h3>Motifs and Patterns</h3>
                    <p>A <span class="key-term">motif</span> is a recurring element that reinforces theme. Common motifs include:</p>
                    <ul>
                        <li>Light and darkness (knowledge/ignorance, good/evil)</li>
                        <li>Water (purification, rebirth, danger)</li>
                        <li>Journeys (self-discovery, transformation)</li>
                        <li>Seasons (life cycles, change)</li>
                    </ul>

                    <h3>Allusion and Intertextuality</h3>
                    <p><span class="literary-device">Allusion</span> enriches meaning by referencing other texts, myths, or historical events. Recognizing allusions deepens interpretation. <span class="work-title">Beloved</span> by <span class="author-name">Toni Morrison</span> alludes to biblical and historical narratives.</p>

                    <h3>Irony</h3>
                    <p>Types of irony include:</p>
                    <ul>
                        <li><span class="key-term">Verbal irony</span>: Saying the opposite of what is meant</li>
                        <li><span class="key-term">Situational irony</span>: Events contradict expectations</li>
                        <li><span class="key-term">Dramatic irony</span>: Audience knows what characters do not</li>
                    </ul>

                    <h3>The Epiphany</h3>
                    <p><span class="author-name">James Joyce</span> developed the literary epiphany—a sudden moment of insight that transforms understanding. In <span class="work-title">Dubliners</span>, characters experience revelations about themselves or their circumstances.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP Literature Course Description; Cirlot, J.E. "A Dictionary of Symbols"; Joyce, James. "Dubliners"</p>
                    </div>
                `
            },
            {
                id: 5,
                title: "Unit 5: Poetry II",
                description: "Advanced poetic analysis including structure, form, and extended metaphor",
                questions: [
                    {
                        question: "A metaphor extended throughout an entire poem or passage is called:",
                        options: [
                            "Mixed metaphor",
                            "Extended metaphor (conceit)",
                            "Dead metaphor",
                            "Implied metaphor"
                        ],
                        correct: 1,
                        explanation: "An extended metaphor (or conceit) is a comparison developed at length through multiple related images. John Donne's comparison of lovers to a compass in 'A Valediction' is a famous example."
                    },
                    {
                        question: "The Shakespearean sonnet consists of:",
                        options: [
                            "An octave and sestet",
                            "Three quatrains and a couplet",
                            "Seven couplets",
                            "Free verse in 14 lines"
                        ],
                        correct: 1,
                        explanation: "The Shakespearean (English) sonnet has three quatrains (ABAB CDCD EFEF) followed by a rhyming couplet (GG). The couplet often provides a turn or resolution."
                    },
                    {
                        question: "The Petrarchan sonnet is divided into:",
                        options: [
                            "Three quatrains and a couplet",
                            "An octave (8 lines) and sestet (6 lines)",
                            "Seven couplets",
                            "Two equal stanzas"
                        ],
                        correct: 1,
                        explanation: "The Petrarchan (Italian) sonnet has an octave (ABBAABBA) presenting a problem or situation, and a sestet (various schemes) offering resolution or reflection after the volta (turn)."
                    },
                    {
                        question: "The 'volta' or 'turn' in a sonnet is:",
                        options: [
                            "The final couplet",
                            "A shift in thought, argument, or emotion",
                            "The rhyme scheme",
                            "The first line of the poem"
                        ],
                        correct: 1,
                        explanation: "The volta is the pivotal shift in a sonnet where the argument turns, a new perspective emerges, or the emotional tone changes. In Petrarchan sonnets, it typically occurs between octave and sestet."
                    },
                    {
                        question: "A villanelle is characterized by:",
                        options: [
                            "14 lines in iambic pentameter",
                            "19 lines with two repeating refrains",
                            "Unrhymed verse in any length",
                            "Three-line stanzas without repetition"
                        ],
                        correct: 1,
                        explanation: "A villanelle has 19 lines: five tercets and a quatrain, with two alternating refrains. Dylan Thomas's 'Do Not Go Gentle into That Good Night' is a famous example."
                    },
                    {
                        question: "Free verse poetry is characterized by:",
                        options: [
                            "Strict adherence to traditional meter",
                            "Absence of regular meter and rhyme scheme",
                            "A required number of syllables per line",
                            "Mandatory use of couplets"
                        ],
                        correct: 1,
                        explanation: "Free verse lacks regular meter or rhyme scheme, relying instead on natural speech rhythms, line breaks, and other techniques for structure and effect."
                    },
                    {
                        question: "In poetry, 'apostrophe' refers to:",
                        options: [
                            "A punctuation mark",
                            "Direct address to an absent person, abstract idea, or object",
                            "A type of rhyme",
                            "The omission of words"
                        ],
                        correct: 1,
                        explanation: "Apostrophe is a figure of speech where the speaker addresses someone absent, dead, or something non-human as if it could respond ('O Death, where is thy sting?')."
                    },
                    {
                        question: "The term 'conceit' in poetry specifically refers to:",
                        options: [
                            "The poet's arrogance",
                            "An elaborate or unusual extended metaphor",
                            "A simple comparison",
                            "The poem's main idea"
                        ],
                        correct: 1,
                        explanation: "A conceit is an extended metaphor with complex logic, comparing two very different things in surprising ways. Metaphysical poets like Donne were known for their elaborate conceits."
                    },
                    {
                        question: "Synecdoche is a figure of speech in which:",
                        options: [
                            "The opposite of what is meant is stated",
                            "A part represents the whole or vice versa",
                            "Non-human things are given human qualities",
                            "An absent person is addressed"
                        ],
                        correct: 1,
                        explanation: "Synecdoche uses a part to represent the whole ('all hands on deck') or the whole to represent a part. It's related to metonymy but specifically involves part-whole relationships."
                    },
                    {
                        question: "The emotional atmosphere created for the reader is called:",
                        options: [
                            "Tone",
                            "Mood",
                            "Voice",
                            "Theme"
                        ],
                        correct: 1,
                        explanation: "Mood is the emotional atmosphere that affects the reader, created through setting, imagery, and diction. Tone is the speaker's attitude; mood is the feeling evoked in readers."
                    }
                ],
                flashcards: [
                    { front: "Extended Metaphor (Conceit)", back: "A comparison developed at length through multiple related images throughout a work" },
                    { front: "Shakespearean Sonnet", back: "14 lines: three quatrains (ABAB CDCD EFEF) and a closing couplet (GG)" },
                    { front: "Petrarchan Sonnet", back: "14 lines: an octave (ABBAABBA) and a sestet with variable rhyme scheme" },
                    { front: "Volta", back: "The 'turn' in a sonnet—a shift in thought, argument, or emotion" },
                    { front: "Villanelle", back: "19-line form with five tercets and a quatrain, featuring two repeating refrains" },
                    { front: "Free Verse", back: "Poetry without regular meter or rhyme scheme, using natural speech rhythms" },
                    { front: "Apostrophe", back: "Direct address to an absent person, abstract concept, or object" },
                    { front: "Synecdoche", back: "A figure of speech where a part represents the whole or vice versa" },
                    { front: "Mood", back: "The emotional atmosphere created for the reader through imagery, setting, and diction" },
                    { front: "Metonymy", back: "Substituting the name of something with something closely associated ('the crown' for royalty)" }
                ],
                summary: `
                    <h3>Poetic Forms</h3>
                    <p>Fixed forms impose specific constraints that shape meaning:</p>
                    <ul>
                        <li><span class="key-term">Shakespearean Sonnet</span>: Three quatrains + couplet; turn often in couplet</li>
                        <li><span class="key-term">Petrarchan Sonnet</span>: Octave + sestet; turn between them</li>
                        <li><span class="key-term">Villanelle</span>: 19 lines with repeating refrains (ABA pattern)</li>
                        <li><span class="key-term">Free Verse</span>: No fixed meter or rhyme; relies on other techniques</li>
                    </ul>

                    <h3>The Extended Metaphor</h3>
                    <p>A <span class="literary-device">conceit</span> is an elaborate extended metaphor. <span class="author-name">John Donne</span>'s metaphysical conceits compare lovers to compasses, souls to gold, and separation to death—finding unity in apparent opposites.</p>

                    <h3>Additional Figures of Speech</h3>
                    <ul>
                        <li><span class="literary-device">Apostrophe</span>: Addressing the absent or abstract ("O Death!")</li>
                        <li><span class="literary-device">Synecdoche</span>: Part for whole ("hired hands")</li>
                        <li><span class="literary-device">Metonymy</span>: Associated term substitution ("the pen is mightier")</li>
                    </ul>

                    <h3>Tone vs. Mood</h3>
                    <p><span class="key-term">Tone</span> is the speaker's attitude toward subject or audience. <span class="key-term">Mood</span> is the emotional atmosphere experienced by readers. A bitter tone might create a melancholic mood.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP Literature Course Description; Fussell, Paul. "Poetic Meter and Poetic Form"; Poetry Foundation (poetryfoundation.org)</p>
                    </div>
                `
            },
            {
                id: 6,
                title: "Unit 6: Longer Fiction or Drama II",
                description: "Complex narratives, multiple perspectives, and social commentary",
                questions: [
                    {
                        question: "A narrative technique using multiple narrators to tell the same story from different perspectives is called:",
                        options: [
                            "Unreliable narration",
                            "Stream of consciousness",
                            "Multiple or polyphonic narration",
                            "Omniscient narration"
                        ],
                        correct: 2,
                        explanation: "Multiple (polyphonic) narration presents events through different characters' viewpoints, often revealing how perspective shapes truth. Faulkner's 'As I Lay Dying' uses 15 narrators."
                    },
                    {
                        question: "A 'bildungsroman' is a novel that focuses on:",
                        options: [
                            "A detective solving a crime",
                            "The psychological and moral growth of the protagonist",
                            "A journey to a distant land",
                            "Social criticism of the upper class"
                        ],
                        correct: 1,
                        explanation: "A bildungsroman (German: 'novel of formation') traces the protagonist's development from youth to maturity. Examples include 'Jane Eyre,' 'Great Expectations,' and 'The Catcher in the Rye.'"
                    },
                    {
                        question: "Social commentary in literature refers to:",
                        options: [
                            "Characters discussing current events",
                            "Using narrative to critique social conditions or institutions",
                            "Historical accuracy in fiction",
                            "Footnotes explaining social context"
                        ],
                        correct: 1,
                        explanation: "Social commentary uses literature to critique society, expose injustice, or question cultural norms. Dickens critiqued Victorian poverty; Morrison examines the legacy of slavery."
                    },
                    {
                        question: "The term 'frame narrative' describes:",
                        options: [
                            "A story told in flashback",
                            "A story within a story, with an outer narrative containing inner tales",
                            "A narrative without an ending",
                            "A first-person narrative"
                        ],
                        correct: 1,
                        explanation: "A frame narrative is a story that contains another story. 'Wuthering Heights' uses Lockwood's visit to frame Nelly's narration of Heathcliff's history."
                    },
                    {
                        question: "In drama, the 'fourth wall' refers to:",
                        options: [
                            "The back wall of the stage",
                            "The imaginary barrier between performers and audience",
                            "The theater's entrance",
                            "The closing scene of a play"
                        ],
                        correct: 1,
                        explanation: "The fourth wall is the imaginary barrier between the stage and audience. 'Breaking the fourth wall' occurs when characters acknowledge or address the audience directly."
                    },
                    {
                        question: "Naturalism in literature is characterized by:",
                        options: [
                            "Idealized portrayals of nature",
                            "Deterministic view of human behavior shaped by environment and heredity",
                            "Supernatural elements and fantasy",
                            "Focus on the upper classes"
                        ],
                        correct: 1,
                        explanation: "Naturalism presents characters as products of heredity and environment, with little free will. Writers like Zola and Dreiser depicted harsh realities affecting lower classes."
                    },
                    {
                        question: "An 'anti-hero' is a protagonist who:",
                        options: [
                            "Opposes the main character",
                            "Lacks traditional heroic qualities",
                            "Dies at the end of the story",
                            "Represents pure evil"
                        ],
                        correct: 1,
                        explanation: "An anti-hero is a protagonist who lacks conventional heroic attributes like courage, morality, or idealism. They may be flawed, passive, or morally ambiguous."
                    },
                    {
                        question: "The technique of 'dramatic monologue' in poetry involves:",
                        options: [
                            "Two characters in dialogue",
                            "A speaker addressing a silent listener, revealing character through speech",
                            "The narrator describing events objectively",
                            "Choral recitation"
                        ],
                        correct: 1,
                        explanation: "A dramatic monologue features a speaker addressing a silent listener, unintentionally revealing aspects of their character. Browning's 'My Last Duchess' is a classic example."
                    },
                    {
                        question: "In 'The Great Gatsby,' the green light primarily symbolizes:",
                        options: [
                            "Money and materialism only",
                            "Gatsby's hopes and the American Dream",
                            "Environmental concerns",
                            "Traffic signals of the era"
                        ],
                        correct: 1,
                        explanation: "The green light at the end of Daisy's dock symbolizes Gatsby's hopes, dreams, and longing—representing both personal desire and the broader American Dream's promise and elusiveness."
                    },
                    {
                        question: "A 'deus ex machina' ending is generally considered:",
                        options: [
                            "The most satisfying type of resolution",
                            "A contrived solution that appears suddenly without proper setup",
                            "A tragic ending",
                            "An open-ended conclusion"
                        ],
                        correct: 1,
                        explanation: "Deus ex machina ('god from the machine') refers to an improbable plot device introduced to resolve conflict, often considered a weakness because it lacks proper narrative preparation."
                    }
                ],
                flashcards: [
                    { front: "Polyphonic Narration", back: "Multiple narrators telling the same story from different perspectives" },
                    { front: "Bildungsroman", back: "A novel tracing the protagonist's psychological and moral development from youth to maturity" },
                    { front: "Frame Narrative", back: "A story within a story, with an outer narrative containing inner tales" },
                    { front: "Fourth Wall", back: "The imaginary barrier between performers and audience in theater" },
                    { front: "Naturalism", back: "Literary movement depicting characters as determined by heredity and environment" },
                    { front: "Anti-hero", back: "A protagonist who lacks traditional heroic qualities" },
                    { front: "Dramatic Monologue", back: "A speaker addresses a silent listener, revealing character through speech" },
                    { front: "Social Commentary", back: "Using narrative to critique social conditions or institutions" },
                    { front: "Deus Ex Machina", back: "A contrived plot device introduced suddenly to resolve conflict" },
                    { front: "Epistolary Novel", back: "A novel told through letters, diary entries, or documents" }
                ],
                summary: `
                    <h3>Complex Narrative Structures</h3>
                    <p>Advanced fiction employs sophisticated techniques:</p>
                    <ul>
                        <li><span class="key-term">Polyphonic narration</span>: Multiple voices tell the story</li>
                        <li><span class="key-term">Frame narrative</span>: Stories nested within stories</li>
                        <li><span class="key-term">Non-linear chronology</span>: Time fragmented or rearranged</li>
                    </ul>

                    <h3>The Bildungsroman</h3>
                    <p>The <span class="key-term">bildungsroman</span> or "coming-of-age" novel traces a protagonist's growth. <span class="work-title">Jane Eyre</span> by <span class="author-name">Charlotte Brontë</span> follows Jane from orphaned childhood to independent womanhood.</p>

                    <h3>Literary Movements</h3>
                    <ul>
                        <li><span class="key-term">Realism</span>: Faithful representation of everyday life</li>
                        <li><span class="key-term">Naturalism</span>: Deterministic view; characters shaped by forces beyond control</li>
                        <li><span class="key-term">Modernism</span>: Experimentation with form; fragmentation; stream of consciousness</li>
                    </ul>

                    <h3>The Anti-Hero</h3>
                    <p>Unlike traditional heroes, <span class="key-term">anti-heroes</span> lack noble qualities. <span class="author-name">Dostoevsky's</span> Underground Man and <span class="author-name">Camus's</span> Meursault challenge heroic conventions.</p>

                    <h3>Drama Techniques</h3>
                    <p>The <span class="key-term">fourth wall</span> separates performers from audience. Breaking it creates direct engagement. <span class="author-name">Brecht's</span> epic theater deliberately breaks the fourth wall to prevent emotional identification.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP Literature Course Description; Moretti, Franco. "The Way of the World: The Bildungsroman in European Culture"; Brecht, Bertolt. "Brecht on Theatre"</p>
                    </div>
                `
            },
            {
                id: 7,
                title: "Unit 7: Short Fiction III",
                description: "Synthesis: interpreting meaning through literary elements",
                questions: [
                    {
                        question: "When analyzing how a text creates meaning, readers should consider:",
                        options: [
                            "Only the plot events",
                            "The author's biography exclusively",
                            "The interplay of multiple literary elements",
                            "Just the historical context"
                        ],
                        correct: 2,
                        explanation: "Meaning emerges from the interplay of character, setting, structure, language, and theme. Skilled readers analyze how these elements work together to create overall significance."
                    },
                    {
                        question: "A literary interpretation must be:",
                        options: [
                            "Identical to every other reader's interpretation",
                            "Based solely on personal feelings",
                            "Supported by textual evidence",
                            "Approved by the author"
                        ],
                        correct: 2,
                        explanation: "Valid literary interpretations must be grounded in textual evidence. While multiple interpretations are possible, they must be defensible through specific references to the text."
                    },
                    {
                        question: "The concept of 'close reading' involves:",
                        options: [
                            "Reading quickly for plot summary",
                            "Careful analysis of language, structure, and literary devices",
                            "Reading only canonical texts",
                            "Focusing exclusively on theme"
                        ],
                        correct: 1,
                        explanation: "Close reading involves careful, detailed analysis of a text's language, structure, and literary devices to understand how they contribute to meaning."
                    },
                    {
                        question: "When a text's meaning remains uncertain or open to multiple interpretations, this is called:",
                        options: [
                            "Poor writing",
                            "Ambiguity",
                            "Contradiction",
                            "Error"
                        ],
                        correct: 1,
                        explanation: "Ambiguity in literature allows for multiple valid interpretations. Rather than a flaw, deliberate ambiguity often reflects the complexity of human experience."
                    },
                    {
                        question: "In 'The Lottery' by Shirley Jackson, the story's power derives primarily from:",
                        options: [
                            "Its romantic subplot",
                            "The contrast between mundane setting and horrific revelation",
                            "Its complex narrative structure",
                            "Its historical accuracy"
                        ],
                        correct: 1,
                        explanation: "Jackson's story gains power from the contrast between the ordinary village setting and the shocking revelation of ritual violence, commenting on conformity and tradition."
                    },
                    {
                        question: "A thesis statement for literary analysis should:",
                        options: [
                            "Summarize the plot",
                            "State the author's biography",
                            "Make an arguable claim about the text's meaning",
                            "List all literary devices used"
                        ],
                        correct: 2,
                        explanation: "A literary thesis makes an arguable, specific claim about how the text creates meaning, which the essay will support with evidence and analysis."
                    },
                    {
                        question: "Contextual analysis considers:",
                        options: [
                            "Only the words on the page",
                            "Historical, cultural, and biographical factors influencing the text",
                            "Future events predicted by the text",
                            "Only the reader's personal experience"
                        ],
                        correct: 1,
                        explanation: "Contextual analysis examines how historical period, cultural circumstances, and the author's background influence a text's creation and meaning."
                    },
                    {
                        question: "The difference between summary and analysis is:",
                        options: [
                            "There is no difference",
                            "Summary tells what happens; analysis explains how and why it matters",
                            "Analysis is shorter than summary",
                            "Summary is more difficult"
                        ],
                        correct: 1,
                        explanation: "Summary recounts events (what happens), while analysis examines how literary elements create meaning and why they matter (the 'so what?' question)."
                    },
                    {
                        question: "When analyzing a text, considering the author's choices helps readers understand:",
                        options: [
                            "The author's daily routine",
                            "How deliberate decisions shape meaning and effect",
                            "The publishing industry",
                            "Future works by the author"
                        ],
                        correct: 1,
                        explanation: "Analyzing authorial choices—in structure, language, perspective—reveals how deliberate decisions create specific effects and meanings."
                    },
                    {
                        question: "Synthesis in literary analysis involves:",
                        options: [
                            "Copying from sources",
                            "Combining multiple observations into a coherent interpretation",
                            "Ignoring contradictory evidence",
                            "Summarizing each paragraph"
                        ],
                        correct: 1,
                        explanation: "Synthesis combines multiple textual observations and analytical insights into a unified, coherent interpretation that addresses how elements work together."
                    }
                ],
                flashcards: [
                    { front: "Close Reading", back: "Careful, detailed analysis of language, structure, and literary devices to understand how they create meaning" },
                    { front: "Thesis Statement", back: "An arguable claim about a text's meaning that the essay will support with evidence" },
                    { front: "Textual Evidence", back: "Specific quotes or details from the text that support analytical claims" },
                    { front: "Analysis vs. Summary", back: "Summary tells what happens; analysis explains how and why it matters" },
                    { front: "Contextual Analysis", back: "Examining historical, cultural, and biographical factors that influence a text" },
                    { front: "Synthesis", back: "Combining multiple observations into a coherent, unified interpretation" },
                    { front: "Authorial Choice", back: "Deliberate decisions by the author that shape meaning and effect" },
                    { front: "Interpretation", back: "A reader's understanding of a text's meaning, supported by evidence" },
                    { front: "Literary Significance", back: "The importance or meaning of literary elements in context" },
                    { front: "Defensible Claim", back: "An interpretation that can be supported with textual evidence" }
                ],
                summary: `
                    <h3>Interpretive Strategies</h3>
                    <p>Literary interpretation involves making meaning from texts through careful analysis. Valid interpretations must be:</p>
                    <ul>
                        <li>Grounded in <span class="key-term">textual evidence</span></li>
                        <li>Aware of how elements work together</li>
                        <li>Attentive to <span class="key-term">ambiguity</span> and complexity</li>
                    </ul>

                    <h3>Close Reading</h3>
                    <p><span class="key-term">Close reading</span> examines language carefully—word choice, syntax, imagery, figurative language—to understand how meaning is constructed at the sentence and paragraph level.</p>

                    <h3>Analysis vs. Summary</h3>
                    <p><span class="key-term">Summary</span> answers "what happens?" <span class="key-term">Analysis</span> answers "how does it work?" and "why does it matter?" Strong literary essays move beyond summary to examine technique and significance.</p>

                    <h3>Building Interpretations</h3>
                    <p>Effective literary arguments:</p>
                    <ul>
                        <li>Make specific, arguable <span class="key-term">thesis claims</span></li>
                        <li>Support claims with <span class="key-term">textual evidence</span></li>
                        <li>Explain how evidence supports the claim</li>
                        <li><span class="key-term">Synthesize</span> observations into unified interpretations</li>
                    </ul>

                    <h3>Contextual Considerations</h3>
                    <p>Texts exist within contexts. Understanding historical period, cultural norms, and authorial background enriches interpretation without replacing close textual analysis.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP Literature Course Description; Scholes, Robert. "Textual Power"; Brooks, Cleanth. "The Well Wrought Urn"</p>
                    </div>
                `
            },
            {
                id: 8,
                title: "Unit 8: Poetry III",
                description: "Synthesis: interpreting poetry through form, language, and meaning",
                questions: [
                    {
                        question: "When analyzing poetry, form and content:",
                        options: [
                            "Should be considered separately",
                            "Work together to create meaning",
                            "Are unrelated",
                            "Only form matters"
                        ],
                        correct: 1,
                        explanation: "In poetry, form and content are inseparable. The structure, meter, rhyme, and visual arrangement all contribute to and reinforce the poem's meaning."
                    },
                    {
                        question: "A poem's 'speaker' is:",
                        options: [
                            "Always the poet",
                            "The voice delivering the poem, which may differ from the poet",
                            "The reader",
                            "A historical figure"
                        ],
                        correct: 1,
                        explanation: "The speaker is the voice or persona delivering the poem, which may or may not represent the poet. Analyzing speaker helps readers understand perspective and tone."
                    },
                    {
                        question: "When analyzing word choice (diction) in poetry, consider:",
                        options: [
                            "Only the dictionary definitions",
                            "Denotation, connotation, and sound qualities",
                            "Just the rhyme scheme",
                            "Only words longer than five letters"
                        ],
                        correct: 1,
                        explanation: "Diction analysis considers literal meaning (denotation), associations (connotation), and sound qualities, all of which contribute to the poem's effects."
                    },
                    {
                        question: "In Robert Frost's 'The Road Not Taken,' the speaker's tone in the final lines is often interpreted as:",
                        options: [
                            "Purely triumphant",
                            "Ironic or wistful, acknowledging the impossibility of knowing what might have been",
                            "Angry and bitter",
                            "Completely indifferent"
                        ],
                        correct: 1,
                        explanation: "Frost's poem is often misread as simply celebrating individualism. The tone is more complex, with the speaker acknowledging that the 'difference' cannot truly be known."
                    },
                    {
                        question: "Imagery in poetry appeals to:",
                        options: [
                            "Only the sense of sight",
                            "The five senses: sight, sound, taste, touch, smell",
                            "Only abstract concepts",
                            "Mathematical reasoning"
                        ],
                        correct: 1,
                        explanation: "Imagery creates sensory experiences through language, appealing to sight, sound, taste, touch, and smell to make poems vivid and emotionally resonant."
                    },
                    {
                        question: "The rhythm of a poem can reinforce meaning by:",
                        options: [
                            "Having no relationship to content",
                            "Mirroring the emotional content through pace and emphasis",
                            "Always using the same meter",
                            "Avoiding patterns entirely"
                        ],
                        correct: 1,
                        explanation: "Rhythm can mirror content—rushed rhythm for urgency, slow pace for contemplation, irregular meter for disorder. Form reinforces meaning."
                    },
                    {
                        question: "When a poem references another text or cultural knowledge, this creates:",
                        options: [
                            "Confusion only",
                            "Intertextual meaning through allusion",
                            "Copyright issues",
                            "Simpler interpretation"
                        ],
                        correct: 1,
                        explanation: "Allusions create layers of meaning by connecting the poem to other texts, myths, or cultural knowledge, enriching interpretation for readers who recognize the references."
                    },
                    {
                        question: "The 'occasion' of a poem refers to:",
                        options: [
                            "When it was published",
                            "The situation or circumstances that prompted the poem",
                            "The poem's length",
                            "Its rhyme scheme"
                        ],
                        correct: 1,
                        explanation: "The occasion is the situation, event, or circumstances prompting the poem—what inspired the speaker to speak. Understanding occasion clarifies purpose and meaning."
                    },
                    {
                        question: "Line breaks in free verse poetry:",
                        options: [
                            "Are random and meaningless",
                            "Create emphasis, pacing, and meaning through placement",
                            "Follow strict rules",
                            "Should be ignored"
                        ],
                        correct: 1,
                        explanation: "In free verse, line breaks are crucial structural choices. They create emphasis, control pacing, highlight words at line ends, and shape how readers experience the poem."
                    },
                    {
                        question: "Analyzing a poem's 'argument' involves:",
                        options: [
                            "Finding where the poet disagrees with critics",
                            "Tracing the development of the poem's ideas or emotional progression",
                            "Counting the number of stanzas",
                            "Identifying the rhyme scheme only"
                        ],
                        correct: 1,
                        explanation: "A poem's 'argument' is its logical or emotional progression—how ideas develop from beginning to end, including any shifts or turns in thought."
                    }
                ],
                flashcards: [
                    { front: "Speaker", back: "The voice or persona delivering the poem, which may differ from the poet" },
                    { front: "Diction", back: "Word choice, including denotation, connotation, and sound qualities" },
                    { front: "Imagery", back: "Language that appeals to the five senses to create vivid sensory experiences" },
                    { front: "Occasion", back: "The situation or circumstances that prompted the poem" },
                    { front: "Line Break", back: "Where a line of poetry ends; in free verse, a deliberate choice affecting meaning" },
                    { front: "Denotation", back: "The dictionary definition or literal meaning of a word" },
                    { front: "Connotation", back: "The associations, feelings, or suggestions a word carries beyond its literal meaning" },
                    { front: "Argument (in poetry)", back: "The logical or emotional progression of ideas throughout a poem" },
                    { front: "Form and Content", back: "The inseparable relationship between a poem's structure and its meaning" },
                    { front: "Sound and Sense", back: "The relationship between a poem's sonic qualities and its meaning" }
                ],
                summary: `
                    <h3>The Speaker</h3>
                    <p>The <span class="key-term">speaker</span> is the voice of the poem—not always the poet. Identifying the speaker's attitude, situation, and perspective is crucial to interpretation.</p>

                    <h3>Diction and Imagery</h3>
                    <p>Word choice creates meaning through:</p>
                    <ul>
                        <li><span class="key-term">Denotation</span>: Literal, dictionary meaning</li>
                        <li><span class="key-term">Connotation</span>: Associations and emotional overtones</li>
                        <li><span class="key-term">Imagery</span>: Sensory details appealing to sight, sound, taste, touch, smell</li>
                    </ul>

                    <h3>Form as Meaning</h3>
                    <p>In poetry, how something is said is inseparable from what is said. Meter, line breaks, stanza structure, and visual arrangement all contribute to meaning.</p>

                    <h3>Sound and Sense</h3>
                    <p>Sound devices reinforce meaning:</p>
                    <ul>
                        <li>Harsh sounds (cacophony) can suggest discord</li>
                        <li>Smooth sounds (euphony) can suggest harmony</li>
                        <li>Rhythm can mirror emotional content</li>
                    </ul>

                    <h3>The Poem's Argument</h3>
                    <p>Trace how ideas develop through the poem. Note shifts (<span class="key-term">voltas</span>) where tone or thought changes. The ending often provides resolution or deliberate irresolution.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP Literature Course Description; Vendler, Helen. "Poems, Poets, Poetry"; Poetry Foundation (poetryfoundation.org)</p>
                    </div>
                `
            },
            {
                id: 9,
                title: "Unit 9: Longer Fiction or Drama III",
                description: "Synthesis: examining complex texts through multiple critical lenses",
                questions: [
                    {
                        question: "Critical lenses (such as feminist, Marxist, or postcolonial criticism) provide:",
                        options: [
                            "The only correct interpretation",
                            "Different perspectives for analyzing texts",
                            "Irrelevant modern impositions",
                            "Simple summaries"
                        ],
                        correct: 1,
                        explanation: "Critical lenses offer different frameworks for interpretation, each highlighting certain aspects of texts. Multiple perspectives can coexist and enrich understanding."
                    },
                    {
                        question: "A feminist critical approach might examine:",
                        options: [
                            "Only texts by women",
                            "How gender roles, power dynamics, and women's experiences are portrayed",
                            "Mathematical patterns in the text",
                            "Only romantic relationships"
                        ],
                        correct: 1,
                        explanation: "Feminist criticism analyzes representations of gender, power dynamics between men and women, and how texts reinforce or challenge patriarchal assumptions."
                    },
                    {
                        question: "Postcolonial criticism focuses on:",
                        options: [
                            "Texts written before colonialism",
                            "The effects of colonialism and empire on culture, identity, and literature",
                            "Only African literature",
                            "Grammar and spelling"
                        ],
                        correct: 1,
                        explanation: "Postcolonial criticism examines how colonialism affects culture, identity, and representation, analyzing both colonial texts and responses from colonized peoples."
                    },
                    {
                        question: "In analyzing 'Heart of Darkness,' a postcolonial critic might examine:",
                        options: [
                            "Only the adventure plot",
                            "How Africa and Africans are represented and what this reveals about colonial attitudes",
                            "Conrad's grammar",
                            "The book's sales figures"
                        ],
                        correct: 1,
                        explanation: "Postcolonial readings of Conrad's novella examine its representation of Africa and Africans, debating whether it critiques or reinforces colonial attitudes."
                    },
                    {
                        question: "A Marxist critical approach analyzes:",
                        options: [
                            "Only Russian literature",
                            "Class relations, economic conditions, and power structures",
                            "Religious themes only",
                            "The author's political party"
                        ],
                        correct: 1,
                        explanation: "Marxist criticism examines how literature reflects and shapes class relations, economic conditions, and ideological assumptions about wealth and power."
                    },
                    {
                        question: "New Criticism emphasizes:",
                        options: [
                            "The author's biography",
                            "Close reading of the text itself, independent of external context",
                            "The reader's personal feelings",
                            "Historical background only"
                        ],
                        correct: 1,
                        explanation: "New Criticism focuses on the text itself—its language, structure, and literary devices—treating the work as self-contained rather than dependent on external information."
                    },
                    {
                        question: "Reader-response criticism argues that meaning:",
                        options: [
                            "Is fixed by the author",
                            "Is created through the interaction between text and reader",
                            "Does not exist",
                            "Can only be determined by critics"
                        ],
                        correct: 1,
                        explanation: "Reader-response criticism emphasizes that meaning emerges from the transaction between text and reader, with readers actively constructing meaning."
                    },
                    {
                        question: "When writing about complex texts, effective essays:",
                        options: [
                            "Focus on only one element",
                            "Integrate analysis of multiple elements to support a unified interpretation",
                            "Avoid making claims",
                            "Only summarize the plot"
                        ],
                        correct: 1,
                        explanation: "Strong literary essays synthesize analysis of multiple elements—character, setting, language, structure—into a coherent argument about the text's meaning."
                    },
                    {
                        question: "The relationship between literature and society is:",
                        options: [
                            "Non-existent",
                            "Reciprocal—literature reflects and shapes social values",
                            "One-directional only",
                            "Unimportant to analysis"
                        ],
                        correct: 1,
                        explanation: "Literature both reflects social conditions and values and participates in shaping them. Understanding this relationship enriches interpretation."
                    },
                    {
                        question: "A sophisticated literary interpretation typically:",
                        options: [
                            "Ignores complexity and ambiguity",
                            "Acknowledges nuance, tension, and multiple possibilities",
                            "Arrives at simple, definitive answers",
                            "Avoids textual evidence"
                        ],
                        correct: 1,
                        explanation: "Sophisticated interpretations acknowledge complexity, recognize tensions within texts, and remain open to multiple valid readings while still making specific, supported claims."
                    }
                ],
                flashcards: [
                    { front: "Critical Lens", back: "A theoretical framework for analyzing texts from a particular perspective" },
                    { front: "Feminist Criticism", back: "Analyzes gender roles, power dynamics, and representations of women" },
                    { front: "Postcolonial Criticism", back: "Examines effects of colonialism on culture, identity, and literature" },
                    { front: "Marxist Criticism", back: "Analyzes class relations, economic conditions, and power structures" },
                    { front: "New Criticism", back: "Close reading of the text itself, independent of external context" },
                    { front: "Reader-Response Criticism", back: "Meaning is created through interaction between text and reader" },
                    { front: "Psychoanalytic Criticism", back: "Applies psychological theories to analyze characters, authors, or readers" },
                    { front: "Historicism", back: "Examines texts within their historical and cultural contexts" },
                    { front: "Deconstruction", back: "Analyzes inherent contradictions and instabilities within texts" },
                    { front: "Intertextuality", back: "How texts reference, respond to, or build upon other texts" }
                ],
                summary: `
                    <h3>Critical Approaches</h3>
                    <p>Different critical lenses offer frameworks for interpretation:</p>
                    <ul>
                        <li><span class="key-term">Feminist criticism</span>: Gender, power, representation of women</li>
                        <li><span class="key-term">Marxist criticism</span>: Class, economics, ideology</li>
                        <li><span class="key-term">Postcolonial criticism</span>: Empire, colonialism, cultural identity</li>
                        <li><span class="key-term">New Criticism</span>: Close reading of the text itself</li>
                        <li><span class="key-term">Reader-response</span>: Meaning through reader-text interaction</li>
                    </ul>

                    <h3>Synthesizing Interpretations</h3>
                    <p>Sophisticated analysis:</p>
                    <ul>
                        <li>Integrates multiple literary elements</li>
                        <li>Acknowledges complexity and ambiguity</li>
                        <li>Considers multiple critical perspectives</li>
                        <li>Makes specific claims supported by evidence</li>
                    </ul>

                    <h3>Literature and Society</h3>
                    <p>Literature exists within social contexts. It reflects cultural values while also participating in shaping them. <span class="work-title">Things Fall Apart</span> by <span class="author-name">Chinua Achebe</span> responds to colonial narratives about Africa.</p>

                    <h3>The AP Literature Exam</h3>
                    <p>Success requires:</p>
                    <ul>
                        <li>Close reading skills</li>
                        <li>Ability to analyze how literary elements create meaning</li>
                        <li>Clear, evidence-based argumentation</li>
                        <li>Sophisticated vocabulary for discussing literature</li>
                    </ul>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP Literature Course Description; Eagleton, Terry. "Literary Theory: An Introduction"; Said, Edward. "Orientalism"</p>
                    </div>
                `
            }
        ]
    },
    {
        id: 'aplang',
        title: 'AP English Language',
        description: 'Rhetorical analysis, argumentation, and synthesis across nonfiction texts',
        icon: '📝',
        theme: 'aplang-theme',
        units: [
            {
                id: 1,
                title: "Unit 1: Rhetorical Situation",
                description: "Understanding purpose, audience, context, and exigence",
                questions: [
                    {
                        question: "The 'rhetorical situation' includes all of the following EXCEPT:",
                        options: [
                            "The speaker or writer",
                            "The audience",
                            "The grammar rules of English",
                            "The purpose and context"
                        ],
                        correct: 2,
                        explanation: "The rhetorical situation encompasses the speaker, audience, purpose, context, and exigence (the urgency prompting communication). Grammar rules are not part of the rhetorical situation."
                    },
                    {
                        question: "Exigence in rhetoric refers to:",
                        options: [
                            "The length of the text",
                            "The issue, problem, or situation that prompts communication",
                            "The conclusion of an argument",
                            "The author's credentials"
                        ],
                        correct: 1,
                        explanation: "Exigence is the urgent issue, problem, or situation that prompts a writer or speaker to create a text. It's the 'why now?' of communication."
                    },
                    {
                        question: "Understanding the audience helps a writer to:",
                        options: [
                            "Ignore opposing viewpoints",
                            "Tailor language, evidence, and appeals effectively",
                            "Use more complex vocabulary",
                            "Write longer paragraphs"
                        ],
                        correct: 1,
                        explanation: "Audience awareness enables writers to choose appropriate language, select persuasive evidence, and employ effective appeals based on what will resonate with readers."
                    },
                    {
                        question: "The context of a rhetorical situation includes:",
                        options: [
                            "Only the physical location",
                            "Historical, cultural, and social circumstances surrounding the text",
                            "Just the publication date",
                            "The author's age"
                        ],
                        correct: 1,
                        explanation: "Context encompasses the historical moment, cultural environment, and social circumstances in which a text is produced and received, all of which shape meaning."
                    },
                    {
                        question: "A writer's purpose might be to:",
                        options: [
                            "Inform, persuade, entertain, or express",
                            "Only argue a point",
                            "Confuse the reader",
                            "Display vocabulary"
                        ],
                        correct: 0,
                        explanation: "Writers may have various purposes: informing readers about a topic, persuading them to act or believe, entertaining through narrative, or expressing personal feelings and experiences."
                    },
                    {
                        question: "The 'occasion' of a text refers to:",
                        options: [
                            "The date it was written",
                            "The specific event or circumstances prompting the writing",
                            "The genre of writing",
                            "The publication format"
                        ],
                        correct: 1,
                        explanation: "Occasion is the specific event, situation, or circumstances that prompted the creation of a text—what inspired the writer to communicate at that particular moment."
                    },
                    {
                        question: "When analyzing rhetoric, identifying the speaker includes understanding:",
                        options: [
                            "Only their name",
                            "Their background, credentials, biases, and relationship to the subject",
                            "Their favorite color",
                            "Their physical appearance"
                        ],
                        correct: 1,
                        explanation: "Understanding the speaker means examining their expertise, potential biases, relationship to the topic, and credibility—all factors that affect how we interpret their message."
                    },
                    {
                        question: "A text written for experts in a field would likely differ from one for general audiences by:",
                        options: [
                            "Being shorter",
                            "Using more specialized terminology and assuming background knowledge",
                            "Having more pictures",
                            "Being less accurate"
                        ],
                        correct: 1,
                        explanation: "Texts for expert audiences typically use specialized vocabulary, assume prior knowledge, and engage with complex nuances that general audience texts would need to explain."
                    },
                    {
                        question: "The relationship between speaker and audience affects:",
                        options: [
                            "Only the length of the text",
                            "Tone, formality, and the types of appeals used",
                            "The font choice",
                            "Nothing significant"
                        ],
                        correct: 1,
                        explanation: "The speaker-audience relationship shapes communication choices: formal vs. informal tone, types of evidence that will be persuasive, and which appeals (ethos, pathos, logos) will be most effective."
                    },
                    {
                        question: "Multiple purposes in a single text:",
                        options: [
                            "Are impossible",
                            "Are common, as texts often inform while also persuading",
                            "Indicate poor writing",
                            "Only occur in fiction"
                        ],
                        correct: 1,
                        explanation: "Most effective texts serve multiple purposes simultaneously. A speech might inform about an issue while persuading listeners to take action and moving them emotionally."
                    }
                ],
                flashcards: [
                    { front: "Rhetorical Situation", back: "The circumstances of communication: speaker, audience, purpose, context, and exigence" },
                    { front: "Exigence", back: "The issue, problem, or urgency that prompts communication" },
                    { front: "Audience", back: "The intended readers or listeners for whom the text is created" },
                    { front: "Purpose", back: "The writer's goal: to inform, persuade, entertain, or express" },
                    { front: "Context", back: "The historical, cultural, and social circumstances surrounding a text" },
                    { front: "Occasion", back: "The specific event or circumstances prompting the writing" },
                    { front: "Speaker/Writer", back: "The person communicating, whose background and biases shape the message" },
                    { front: "Tone", back: "The speaker's attitude toward the subject or audience" },
                    { front: "Persona", back: "The character or role a writer adopts for a particular text" },
                    { front: "Message", back: "The main idea or argument being communicated" }
                ],
                summary: `
                    <h3>The Rhetorical Situation</h3>
                    <p>Every act of communication occurs within a <span class="key-term">rhetorical situation</span>—the circumstances that shape what is said and how it is received.</p>

                    <h3>Key Elements</h3>
                    <ul>
                        <li><span class="key-term">Exigence</span>: The urgent need or problem prompting communication</li>
                        <li><span class="key-term">Speaker/Writer</span>: Who is communicating, including their background and biases</li>
                        <li><span class="key-term">Audience</span>: Who receives the message, including their knowledge and attitudes</li>
                        <li><span class="key-term">Purpose</span>: What the speaker wants to accomplish</li>
                        <li><span class="key-term">Context</span>: Historical, cultural, and social circumstances</li>
                    </ul>

                    <h3>Analyzing the Situation</h3>
                    <p>Effective rhetorical analysis begins by identifying these elements. Understanding <em>why</em> something was written, <em>for whom</em>, and <em>under what circumstances</em> illuminates how it works.</p>

                    <h3>Purpose in Action</h3>
                    <p>Texts often serve multiple purposes simultaneously:</p>
                    <ul>
                        <li><span class="key-term">Inform</span>: Provide information or explain</li>
                        <li><span class="key-term">Persuade</span>: Convince readers to believe or act</li>
                        <li><span class="key-term">Entertain</span>: Engage through narrative or humor</li>
                        <li><span class="key-term">Express</span>: Share feelings or experiences</li>
                    </ul>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Bitzer, Lloyd. "The Rhetorical Situation"; Lunsford, Andrea. "Everything's an Argument"</p>
                    </div>
                `
            },
            {
                id: 2,
                title: "Unit 2: Claims and Evidence",
                description: "Making arguments with claims, evidence, and reasoning",
                questions: [
                    {
                        question: "A thesis statement in an argument should:",
                        options: [
                            "Be vague and general",
                            "Present a clear, arguable claim",
                            "Simply state a fact",
                            "Ask a question"
                        ],
                        correct: 1,
                        explanation: "A thesis presents a specific, arguable claim that the essay will support. It should be debatable (not a simple fact) and give direction to the argument."
                    },
                    {
                        question: "The difference between a claim and a fact is:",
                        options: [
                            "There is no difference",
                            "A claim is arguable; a fact is verifiable",
                            "Claims are longer than facts",
                            "Facts are more interesting"
                        ],
                        correct: 1,
                        explanation: "Facts are verifiable statements that can be proven true or false. Claims are arguable assertions that require support and can be reasonably debated."
                    },
                    {
                        question: "Evidence in an argument can include:",
                        options: [
                            "Only statistics",
                            "Facts, examples, expert testimony, anecdotes, and data",
                            "Only personal opinions",
                            "Only quotations"
                        ],
                        correct: 1,
                        explanation: "Evidence encompasses various types of support: statistical data, factual examples, expert opinions, personal anecdotes, and other forms of proof that support claims."
                    },
                    {
                        question: "Commentary or reasoning in an argument serves to:",
                        options: [
                            "Fill space in the essay",
                            "Explain how the evidence supports the claim",
                            "Repeat the evidence",
                            "Introduce new topics"
                        ],
                        correct: 1,
                        explanation: "Commentary explains the connection between evidence and claims. It's the writer's analysis that shows why and how the evidence supports the argument."
                    },
                    {
                        question: "A qualifier in an argument:",
                        options: [
                            "Weakens the argument",
                            "Acknowledges limitations and makes claims more precise",
                            "Should be avoided",
                            "Replaces evidence"
                        ],
                        correct: 1,
                        explanation: "Qualifiers (words like 'often,' 'generally,' 'in most cases') acknowledge limitations and make arguments more precise and defensible by avoiding overgeneralization."
                    },
                    {
                        question: "The line of reasoning in an argument refers to:",
                        options: [
                            "The font used",
                            "The logical progression connecting claims to evidence to conclusions",
                            "The length of paragraphs",
                            "The number of sources"
                        ],
                        correct: 1,
                        explanation: "Line of reasoning is the logical pathway connecting claims, evidence, and commentary to build toward conclusions. It shows how ideas connect and build on each other."
                    },
                    {
                        question: "A counterargument:",
                        options: [
                            "Weakens your position",
                            "Addresses opposing viewpoints to strengthen your argument",
                            "Should be ignored",
                            "Is the same as your thesis"
                        ],
                        correct: 1,
                        explanation: "Counterarguments acknowledge and address opposing views, demonstrating that you've considered multiple perspectives. Effectively refuting them strengthens your position."
                    },
                    {
                        question: "Credible evidence is:",
                        options: [
                            "Any evidence that supports your point",
                            "Evidence from reliable, authoritative sources",
                            "Always quantitative",
                            "Only from academic journals"
                        ],
                        correct: 1,
                        explanation: "Credible evidence comes from reliable, authoritative sources with expertise on the topic. Evaluating source credibility is essential to building strong arguments."
                    },
                    {
                        question: "Sufficient evidence means:",
                        options: [
                            "One example is always enough",
                            "Providing enough support to adequately prove the claim",
                            "Using as many sources as possible",
                            "Repeating the same evidence"
                        ],
                        correct: 1,
                        explanation: "Sufficient evidence provides adequate support for claims. One example rarely proves a point; multiple pieces of varied evidence make arguments more convincing."
                    },
                    {
                        question: "A rebuttal:",
                        options: [
                            "Introduces your main argument",
                            "Responds to and refutes counterarguments",
                            "Summarizes your essay",
                            "Provides background information"
                        ],
                        correct: 1,
                        explanation: "A rebuttal directly responds to counterarguments, explaining why opposing views are flawed or why your position remains stronger despite objections."
                    }
                ],
                flashcards: [
                    { front: "Claim", back: "An arguable assertion that requires support; the main point being argued" },
                    { front: "Thesis", back: "The central claim of an essay, typically stating the main argument" },
                    { front: "Evidence", back: "Facts, examples, data, or testimony used to support claims" },
                    { front: "Commentary/Reasoning", back: "Explanation of how evidence supports the claim" },
                    { front: "Qualifier", back: "Words that limit or specify the scope of a claim (e.g., 'often,' 'typically')" },
                    { front: "Line of Reasoning", back: "The logical progression connecting claims, evidence, and conclusions" },
                    { front: "Counterargument", back: "An opposing viewpoint that challenges your position" },
                    { front: "Rebuttal", back: "A response that refutes or addresses counterarguments" },
                    { front: "Credible Evidence", back: "Support from reliable, authoritative sources" },
                    { front: "Sufficient Evidence", back: "Enough evidence to adequately support the claim" }
                ],
                summary: `
                    <h3>Building Arguments</h3>
                    <p>Effective arguments combine <span class="key-term">claims</span> (arguable assertions), <span class="key-term">evidence</span> (support), and <span class="key-term">reasoning</span> (explanation of how evidence supports claims).</p>

                    <h3>Types of Claims</h3>
                    <ul>
                        <li><span class="key-term">Claims of fact</span>: Assertions about what is true</li>
                        <li><span class="key-term">Claims of value</span>: Judgments about quality or worth</li>
                        <li><span class="key-term">Claims of policy</span>: Proposals for action</li>
                    </ul>

                    <h3>Evidence Standards</h3>
                    <p>Strong evidence is:</p>
                    <ul>
                        <li><span class="key-term">Relevant</span>: Directly connected to the claim</li>
                        <li><span class="key-term">Credible</span>: From authoritative sources</li>
                        <li><span class="key-term">Sufficient</span>: Adequate to prove the point</li>
                    </ul>

                    <h3>The Role of Reasoning</h3>
                    <p>Evidence alone doesn't prove a claim. <span class="key-term">Commentary</span> explains the connection, showing readers why the evidence matters and how it supports your position.</p>

                    <h3>Addressing Opposition</h3>
                    <p><span class="key-term">Counterarguments</span> acknowledge opposing views. <span class="key-term">Rebuttals</span> explain why your position remains stronger. Engaging with opposition demonstrates thorough thinking.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Toulmin, Stephen. "The Uses of Argument"; Graff, Gerald. "They Say / I Say"</p>
                    </div>
                `
            },
            {
                id: 3,
                title: "Unit 3: Reasoning and Organization",
                description: "Logical structure, transitions, and coherent argument development",
                questions: [
                    {
                        question: "Inductive reasoning moves from:",
                        options: [
                            "General principles to specific conclusions",
                            "Specific observations to general conclusions",
                            "Conclusion to evidence",
                            "Effect to cause"
                        ],
                        correct: 1,
                        explanation: "Inductive reasoning begins with specific observations or examples and draws a general conclusion. It moves from particular instances to broader generalizations."
                    },
                    {
                        question: "Deductive reasoning moves from:",
                        options: [
                            "Specific to general",
                            "General principles to specific conclusions",
                            "Example to example",
                            "Cause to effect only"
                        ],
                        correct: 1,
                        explanation: "Deductive reasoning starts with general principles or premises and arrives at specific conclusions. If the premises are true and the logic valid, the conclusion must be true."
                    },
                    {
                        question: "A logical fallacy is:",
                        options: [
                            "A type of evidence",
                            "An error in reasoning that undermines an argument",
                            "A rhetorical device",
                            "A concluding technique"
                        ],
                        correct: 1,
                        explanation: "Logical fallacies are errors in reasoning that make arguments invalid or weak. Recognizing fallacies helps writers avoid them and readers identify flawed arguments."
                    },
                    {
                        question: "The ad hominem fallacy involves:",
                        options: [
                            "Attacking the person rather than their argument",
                            "Using too much evidence",
                            "Making valid deductions",
                            "Appealing to authority"
                        ],
                        correct: 0,
                        explanation: "Ad hominem attacks the character or circumstances of the person making an argument rather than addressing the argument itself. It's a fallacy because personal attacks don't refute ideas."
                    },
                    {
                        question: "A straw man fallacy occurs when:",
                        options: [
                            "You support your argument with evidence",
                            "You misrepresent an opponent's position to make it easier to attack",
                            "You use too many examples",
                            "You qualify your claims"
                        ],
                        correct: 1,
                        explanation: "The straw man fallacy distorts or oversimplifies an opponent's argument to make it easier to refute. It attacks a weakened version rather than the actual position."
                    },
                    {
                        question: "Transitions in an argument serve to:",
                        options: [
                            "Decorate the essay",
                            "Guide readers through the logical progression of ideas",
                            "Add word count",
                            "Replace evidence"
                        ],
                        correct: 1,
                        explanation: "Transitions signal relationships between ideas—addition, contrast, cause/effect, sequence—guiding readers through the argument's logical structure."
                    },
                    {
                        question: "The structure of an argument should:",
                        options: [
                            "Always follow a five-paragraph format",
                            "Be determined by the argument's needs and audience expectations",
                            "Avoid any organizational pattern",
                            "Present counterarguments first"
                        ],
                        correct: 1,
                        explanation: "Effective argument structure varies based on purpose, audience, and content. Writers should choose organization that best presents their reasoning to their specific audience."
                    },
                    {
                        question: "A slippery slope fallacy assumes:",
                        options: [
                            "One action will inevitably lead to extreme consequences without justification",
                            "Evidence must be cited",
                            "Arguments need qualifiers",
                            "Deduction is better than induction"
                        ],
                        correct: 0,
                        explanation: "The slippery slope fallacy claims that one event will inevitably lead to a chain of negative consequences without providing evidence for the causal connections."
                    },
                    {
                        question: "False dichotomy (either/or) fallacy:",
                        options: [
                            "Presents two options as the only possibilities when others exist",
                            "Uses too many options",
                            "Compares unlike things",
                            "Appeals to tradition"
                        ],
                        correct: 0,
                        explanation: "False dichotomy presents only two options as if they're the only possibilities, ignoring other alternatives or the possibility of middle ground."
                    },
                    {
                        question: "Coherence in writing refers to:",
                        options: [
                            "Using long sentences",
                            "The logical connection and flow between ideas throughout the text",
                            "Paragraph length",
                            "Citation format"
                        ],
                        correct: 1,
                        explanation: "Coherence is the quality of logical connection between ideas. A coherent text flows smoothly, with each part clearly relating to others and to the whole argument."
                    }
                ],
                flashcards: [
                    { front: "Inductive Reasoning", back: "Moving from specific observations to general conclusions" },
                    { front: "Deductive Reasoning", back: "Moving from general principles to specific conclusions" },
                    { front: "Logical Fallacy", back: "An error in reasoning that undermines the validity of an argument" },
                    { front: "Ad Hominem", back: "Attacking the person making an argument rather than the argument itself" },
                    { front: "Straw Man", back: "Misrepresenting an opponent's position to make it easier to attack" },
                    { front: "Slippery Slope", back: "Assuming one action will lead to extreme consequences without justification" },
                    { front: "False Dichotomy", back: "Presenting only two options as if they're the only possibilities" },
                    { front: "Transitions", back: "Words and phrases that guide readers through logical progression" },
                    { front: "Coherence", back: "The logical connection and flow between ideas throughout a text" },
                    { front: "Syllogism", back: "A form of deductive reasoning with a major premise, minor premise, and conclusion" }
                ],
                summary: `
                    <h3>Types of Reasoning</h3>
                    <ul>
                        <li><span class="key-term">Inductive</span>: Specific observations → general conclusions</li>
                        <li><span class="key-term">Deductive</span>: General premises → specific conclusions</li>
                    </ul>

                    <h3>Common Logical Fallacies</h3>
                    <p>Recognizing fallacies strengthens analysis and argument:</p>
                    <ul>
                        <li><span class="key-term">Ad hominem</span>: Attacking the person, not the argument</li>
                        <li><span class="key-term">Straw man</span>: Misrepresenting opposing views</li>
                        <li><span class="key-term">Slippery slope</span>: Unjustified chain of consequences</li>
                        <li><span class="key-term">False dichotomy</span>: Only two options when more exist</li>
                        <li><span class="key-term">Hasty generalization</span>: Conclusions from insufficient evidence</li>
                    </ul>

                    <h3>Organization</h3>
                    <p>Effective organization presents ideas in logical order. Common patterns include:</p>
                    <ul>
                        <li>Chronological (time order)</li>
                        <li>Cause and effect</li>
                        <li>Problem and solution</li>
                        <li>Compare and contrast</li>
                        <li>Order of importance</li>
                    </ul>

                    <h3>Transitions and Coherence</h3>
                    <p><span class="key-term">Transitions</span> signal relationships: addition (furthermore), contrast (however), cause/effect (therefore), sequence (finally). They create <span class="key-term">coherence</span>—logical flow throughout the text.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Aristotle. "Prior Analytics"; Corbett, Edward. "Classical Rhetoric for the Modern Student"</p>
                    </div>
                `
            },
            {
                id: 4,
                title: "Unit 4: Rhetorical Appeals",
                description: "Ethos, pathos, logos, and persuasive strategies",
                questions: [
                    {
                        question: "Ethos refers to:",
                        options: [
                            "Emotional appeal",
                            "Logical appeal",
                            "Credibility and character of the speaker",
                            "Use of statistics"
                        ],
                        correct: 2,
                        explanation: "Ethos is the appeal to the speaker's credibility, character, and trustworthiness. Writers establish ethos through expertise, fairness, and demonstrating shared values with the audience."
                    },
                    {
                        question: "Pathos refers to:",
                        options: [
                            "Appeal to logic",
                            "Appeal to emotion",
                            "Appeal to authority",
                            "Appeal to tradition"
                        ],
                        correct: 1,
                        explanation: "Pathos is the appeal to the audience's emotions—fear, sympathy, pride, anger, hope. Effective pathos connects readers emotionally to the argument."
                    },
                    {
                        question: "Logos refers to:",
                        options: [
                            "Appeal to emotion",
                            "Appeal to the speaker's reputation",
                            "Appeal to logic and reason",
                            "Appeal to patriotism"
                        ],
                        correct: 2,
                        explanation: "Logos is the appeal to logic and reason through evidence, facts, statistics, and sound reasoning. It relies on the argument's internal coherence and factual support."
                    },
                    {
                        question: "A writer might establish ethos by:",
                        options: [
                            "Using emotional language",
                            "Demonstrating expertise and acknowledging opposing views fairly",
                            "Telling jokes",
                            "Using long sentences"
                        ],
                        correct: 1,
                        explanation: "Writers build ethos by demonstrating knowledge, citing credible sources, showing fairness to opposing views, and establishing common ground with the audience."
                    },
                    {
                        question: "An effective use of pathos:",
                        options: [
                            "Manipulates through fear alone",
                            "Connects emotionally while supporting the logical argument",
                            "Replaces the need for evidence",
                            "Appeals only to anger"
                        ],
                        correct: 1,
                        explanation: "Effective pathos enhances a logical argument by creating emotional connection, not replacing evidence. The strongest arguments combine ethos, pathos, and logos."
                    },
                    {
                        question: "Kairos refers to:",
                        options: [
                            "The use of statistics",
                            "The opportune moment or timeliness of an argument",
                            "The speaker's credentials",
                            "The conclusion of a speech"
                        ],
                        correct: 1,
                        explanation: "Kairos is the opportune moment—the right time and context for an argument. Understanding kairos helps writers address what's timely and relevant to their audience."
                    },
                    {
                        question: "An appeal to authority is effective when:",
                        options: [
                            "Any famous person supports the claim",
                            "The authority is genuinely expert in the relevant field",
                            "The authority agrees with the writer",
                            "The audience has heard of the person"
                        ],
                        correct: 1,
                        explanation: "Appeals to authority are valid when the cited person is a genuine expert in the relevant field. Celebrity endorsements without expertise are weak appeals."
                    },
                    {
                        question: "Rhetorical questions serve to:",
                        options: [
                            "Confuse the audience",
                            "Engage readers and prompt them to consider the writer's point",
                            "Admit ignorance",
                            "End an essay"
                        ],
                        correct: 1,
                        explanation: "Rhetorical questions engage readers by prompting them to consider the writer's point. They imply an obvious answer that supports the argument."
                    },
                    {
                        question: "Anaphora (repetition at the beginning of successive sentences) creates:",
                        options: [
                            "Confusion",
                            "Emphasis and rhythm that reinforces the message",
                            "Boredom",
                            "Logical fallacies"
                        ],
                        correct: 1,
                        explanation: "Anaphora creates emphasis and rhythm through repetition. Martin Luther King Jr.'s 'I have a dream' repetition is a famous example of anaphora's power."
                    },
                    {
                        question: "The most effective arguments typically:",
                        options: [
                            "Use only logos",
                            "Use only pathos",
                            "Balance ethos, pathos, and logos appropriately for the situation",
                            "Avoid all emotional appeal"
                        ],
                        correct: 2,
                        explanation: "The strongest arguments balance all three appeals, using credibility (ethos), emotion (pathos), and logic (logos) in proportions appropriate to the audience and purpose."
                    }
                ],
                flashcards: [
                    { front: "Ethos", back: "Appeal to credibility, character, and trustworthiness of the speaker" },
                    { front: "Pathos", back: "Appeal to the audience's emotions" },
                    { front: "Logos", back: "Appeal to logic and reason through evidence and sound argument" },
                    { front: "Kairos", back: "The opportune moment; timeliness and appropriateness of an argument" },
                    { front: "Rhetorical Question", back: "A question asked for effect, not expecting an answer" },
                    { front: "Anaphora", back: "Repetition of words at the beginning of successive sentences or clauses" },
                    { front: "Appeal to Authority", back: "Using expert testimony to support a claim" },
                    { front: "Bandwagon Appeal", back: "Suggesting everyone else believes or does something, so you should too" },
                    { front: "Appeal to Tradition", back: "Arguing something is right because it has always been done that way" },
                    { front: "Emotional Appeal", back: "Use of language designed to evoke feelings in the audience" }
                ],
                summary: `
                    <h3>The Rhetorical Triangle</h3>
                    <p>Aristotle identified three modes of persuasion:</p>
                    <ul>
                        <li><span class="key-term">Ethos</span>: Appeal to speaker's credibility and character</li>
                        <li><span class="key-term">Pathos</span>: Appeal to audience's emotions</li>
                        <li><span class="key-term">Logos</span>: Appeal to logic and reason</li>
                    </ul>

                    <h3>Establishing Ethos</h3>
                    <p>Writers build credibility by:</p>
                    <ul>
                        <li>Demonstrating expertise and knowledge</li>
                        <li>Citing credible sources</li>
                        <li>Acknowledging opposing views fairly</li>
                        <li>Using appropriate tone and language</li>
                    </ul>

                    <h3>Using Pathos Effectively</h3>
                    <p><span class="key-term">Pathos</span> connects readers emotionally. Effective emotional appeals complement logical arguments rather than replacing them. Common emotions targeted include fear, hope, pride, sympathy, and anger.</p>

                    <h3>Kairos: Timing Matters</h3>
                    <p><span class="key-term">Kairos</span> is the opportune moment. Effective arguments address timely issues and recognize when audiences are ready to hear particular messages.</p>

                    <h3>Rhetorical Devices</h3>
                    <p>Common devices that enhance appeals:</p>
                    <ul>
                        <li><span class="literary-device">Anaphora</span>: Repetition for emphasis</li>
                        <li><span class="literary-device">Rhetorical questions</span>: Questions that engage readers</li>
                        <li><span class="literary-device">Parallelism</span>: Balanced grammatical structures</li>
                    </ul>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>Aristotle. "Rhetoric"; College Board AP English Language Course Description; Heinrichs, Jay. "Thank You for Arguing"</p>
                    </div>
                `
            },
            {
                id: 5,
                title: "Unit 5: Style and Diction",
                description: "Word choice, syntax, and how style shapes meaning",
                questions: [
                    {
                        question: "Diction refers to:",
                        options: [
                            "The organization of an essay",
                            "Word choice and vocabulary",
                            "Sentence length",
                            "Paragraph structure"
                        ],
                        correct: 1,
                        explanation: "Diction is the writer's word choice, including the vocabulary used and its level of formality, connotations, and appropriateness for the audience."
                    },
                    {
                        question: "Syntax refers to:",
                        options: [
                            "Word choice",
                            "The arrangement of words into sentences",
                            "The thesis statement",
                            "Paragraph organization"
                        ],
                        correct: 1,
                        explanation: "Syntax is sentence structure—how words are arranged into phrases, clauses, and sentences. Syntax choices affect rhythm, emphasis, and meaning."
                    },
                    {
                        question: "Formal diction is characterized by:",
                        options: [
                            "Slang and colloquialisms",
                            "Sophisticated vocabulary and complex sentence structures",
                            "Contractions and casual language",
                            "First-person narrative"
                        ],
                        correct: 1,
                        explanation: "Formal diction uses sophisticated vocabulary, avoids contractions and slang, and typically employs complex sentence structures appropriate for academic or professional contexts."
                    },
                    {
                        question: "The connotation of a word refers to:",
                        options: [
                            "Its dictionary definition",
                            "Its associated feelings and implications",
                            "Its pronunciation",
                            "Its origin"
                        ],
                        correct: 1,
                        explanation: "Connotation is the emotional associations and implications a word carries beyond its literal meaning. 'Home' and 'house' denote the same thing but connote differently."
                    },
                    {
                        question: "Short, declarative sentences often create:",
                        options: [
                            "Confusion",
                            "Emphasis and directness",
                            "Formality",
                            "Ambiguity"
                        ],
                        correct: 1,
                        explanation: "Short, simple sentences create emphasis, urgency, and directness. They stand out amid longer sentences and can deliver powerful statements."
                    },
                    {
                        question: "Periodic sentences:",
                        options: [
                            "Are always short",
                            "Delay the main idea until the end",
                            "Begin with the main clause",
                            "Use only simple words"
                        ],
                        correct: 1,
                        explanation: "Periodic sentences withhold the main idea until the end, building suspense and emphasis. The reader must wait for the sentence's meaning to become clear."
                    },
                    {
                        question: "Cumulative (loose) sentences:",
                        options: [
                            "Save the main idea for last",
                            "Begin with the main clause and add details after",
                            "Are always complex",
                            "Avoid modifiers"
                        ],
                        correct: 1,
                        explanation: "Cumulative sentences begin with the main clause and accumulate details afterward. They feel natural and conversational, piling up information."
                    },
                    {
                        question: "Parallelism in writing:",
                        options: [
                            "Creates imbalance",
                            "Uses similar grammatical structures for related ideas",
                            "Should be avoided",
                            "Only appears in poetry"
                        ],
                        correct: 1,
                        explanation: "Parallelism uses consistent grammatical structures for related ideas, creating balance, rhythm, and clarity. It makes ideas memorable and emphasizes relationships."
                    },
                    {
                        question: "Active voice differs from passive voice in that:",
                        options: [
                            "Active is longer",
                            "Active emphasizes the doer of the action",
                            "Passive is more direct",
                            "There is no real difference"
                        ],
                        correct: 1,
                        explanation: "Active voice emphasizes the subject performing the action ('She wrote the essay'), while passive voice emphasizes the action or receiver ('The essay was written')."
                    },
                    {
                        question: "A writer's style is shaped by:",
                        options: [
                            "Only vocabulary",
                            "The combination of diction, syntax, tone, and rhetorical choices",
                            "Only sentence length",
                            "The topic alone"
                        ],
                        correct: 1,
                        explanation: "Style emerges from the combination of many choices: diction, syntax, tone, figurative language, and rhetorical strategies all contribute to a writer's distinctive voice."
                    }
                ],
                flashcards: [
                    { front: "Diction", back: "Word choice, including vocabulary and level of formality" },
                    { front: "Syntax", back: "The arrangement of words into sentences; sentence structure" },
                    { front: "Connotation", back: "The emotional associations and implications of a word" },
                    { front: "Denotation", back: "The literal, dictionary definition of a word" },
                    { front: "Periodic Sentence", back: "A sentence that delays the main idea until the end" },
                    { front: "Cumulative Sentence", back: "A sentence that begins with the main clause and adds details after" },
                    { front: "Parallelism", back: "Using similar grammatical structures for related ideas" },
                    { front: "Active Voice", back: "Sentence structure where the subject performs the action" },
                    { front: "Passive Voice", back: "Sentence structure where the subject receives the action" },
                    { front: "Formal Diction", back: "Sophisticated vocabulary and complex structures for academic contexts" }
                ],
                summary: `
                    <h3>Diction: Word Choice</h3>
                    <p><span class="key-term">Diction</span> encompasses vocabulary selection. Consider:</p>
                    <ul>
                        <li><span class="key-term">Formal vs. informal</span>: Academic vs. conversational</li>
                        <li><span class="key-term">Denotation vs. connotation</span>: Literal meaning vs. associations</li>
                        <li><span class="key-term">Concrete vs. abstract</span>: Specific vs. general terms</li>
                    </ul>

                    <h3>Syntax: Sentence Structure</h3>
                    <p><span class="key-term">Syntax</span> choices affect emphasis and rhythm:</p>
                    <ul>
                        <li><span class="key-term">Periodic sentences</span>: Main idea at the end (builds suspense)</li>
                        <li><span class="key-term">Cumulative sentences</span>: Main idea first (natural flow)</li>
                        <li><span class="key-term">Sentence variety</span>: Mixing lengths and structures</li>
                    </ul>

                    <h3>Voice and Emphasis</h3>
                    <p><span class="key-term">Active voice</span> emphasizes the doer; <span class="key-term">passive voice</span> emphasizes the action or receiver. Choose based on what deserves emphasis.</p>

                    <h3>Parallelism</h3>
                    <p><span class="key-term">Parallelism</span> uses consistent structures for related ideas:</p>
                    <p>"Government of the people, by the people, for the people" — Lincoln</p>

                    <h3>Style as Strategy</h3>
                    <p>Style choices are strategic. Writers adapt diction and syntax for audience, purpose, and effect. Analyzing style reveals how writers achieve their purposes.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Strunk and White. "The Elements of Style"; Williams, Joseph. "Style: Lessons in Clarity and Grace"</p>
                    </div>
                `
            },
            {
                id: 6,
                title: "Unit 6: Synthesis",
                description: "Combining multiple sources to develop an argument",
                questions: [
                    {
                        question: "Synthesis in academic writing involves:",
                        options: [
                            "Summarizing one source",
                            "Combining information from multiple sources to develop your own argument",
                            "Copying from sources",
                            "Avoiding outside information"
                        ],
                        correct: 1,
                        explanation: "Synthesis combines information from multiple sources, analyzing how they relate to each other and using them to support your own argument or perspective."
                    },
                    {
                        question: "When synthesizing sources, effective writers:",
                        options: [
                            "Quote sources at length without comment",
                            "Explain how sources support, complicate, or challenge each other",
                            "Use only sources that completely agree",
                            "Avoid citing sources"
                        ],
                        correct: 1,
                        explanation: "Effective synthesis shows how sources relate—agreeing, disagreeing, or complicating each other—while the writer maintains their own voice and perspective."
                    },
                    {
                        question: "Attribution in synthesis writing:",
                        options: [
                            "Is optional",
                            "Gives credit to sources and helps readers track ideas",
                            "Should be avoided",
                            "Only applies to direct quotes"
                        ],
                        correct: 1,
                        explanation: "Attribution credits sources for their ideas and helps readers distinguish between the writer's ideas and those from sources. It applies to both quotes and paraphrases."
                    },
                    {
                        question: "The writer's voice in a synthesis essay should:",
                        options: [
                            "Disappear behind the sources",
                            "Guide the reader, interpreting and connecting sources to the argument",
                            "Only appear in the introduction",
                            "Avoid analysis"
                        ],
                        correct: 1,
                        explanation: "The writer's voice should remain prominent, guiding readers through the sources, explaining their significance, and connecting them to the central argument."
                    },
                    {
                        question: "When sources disagree, synthesis writing should:",
                        options: [
                            "Ignore the disagreement",
                            "Acknowledge and address the tension, explaining its significance",
                            "Choose one source and dismiss others",
                            "Avoid the topic entirely"
                        ],
                        correct: 1,
                        explanation: "Disagreement among sources is valuable. Synthesis acknowledges these tensions, explores why sources differ, and uses the complexity to deepen the argument."
                    },
                    {
                        question: "Effective paraphrasing requires:",
                        options: [
                            "Changing a few words from the original",
                            "Restating ideas in your own words while maintaining accuracy",
                            "Making the idea longer",
                            "Removing attribution"
                        ],
                        correct: 1,
                        explanation: "Effective paraphrasing restates ideas completely in your own words and sentence structure while accurately representing the original meaning. Attribution is still required."
                    },
                    {
                        question: "Direct quotations should be used:",
                        options: [
                            "For all source material",
                            "When the exact wording is particularly important or effective",
                            "To avoid analysis",
                            "To fill space"
                        ],
                        correct: 1,
                        explanation: "Direct quotes are best when the original wording is especially powerful, precise, or when analyzing the author's specific language. Paraphrase for other purposes."
                    },
                    {
                        question: "A synthesis essay's thesis should:",
                        options: [
                            "Simply summarize all sources",
                            "Present your own argument informed by but not determined by sources",
                            "Quote multiple sources",
                            "Avoid taking a position"
                        ],
                        correct: 1,
                        explanation: "A synthesis thesis presents your own argument—a position developed through engaging with sources but reflecting your analysis and perspective, not just source summary."
                    },
                    {
                        question: "Evaluating sources for synthesis includes considering:",
                        options: [
                            "Only whether they agree with you",
                            "Credibility, relevance, currency, and potential biases",
                            "Only the source's length",
                            "Only whether they are online"
                        ],
                        correct: 1,
                        explanation: "Source evaluation considers credibility (authority), relevance (connection to topic), currency (timeliness), and potential biases (perspective limitations)."
                    },
                    {
                        question: "Integration of sources means:",
                        options: [
                            "Listing sources separately",
                            "Weaving source material smoothly into your own writing",
                            "Putting all quotes in one paragraph",
                            "Avoiding transitions"
                        ],
                        correct: 1,
                        explanation: "Integration means smoothly incorporating source material into your writing so that it flows naturally, with clear connections to your argument and proper attribution."
                    }
                ],
                flashcards: [
                    { front: "Synthesis", back: "Combining information from multiple sources to develop your own argument" },
                    { front: "Attribution", back: "Giving credit to sources for their ideas; citing sources" },
                    { front: "Paraphrase", back: "Restating source ideas in your own words while maintaining accuracy" },
                    { front: "Direct Quotation", back: "Using the exact words from a source, placed in quotation marks" },
                    { front: "Integration", back: "Weaving source material smoothly into your own writing" },
                    { front: "Source Evaluation", back: "Assessing sources for credibility, relevance, currency, and bias" },
                    { front: "Writer's Voice", back: "The writer's own perspective that guides interpretation of sources" },
                    { front: "Counterargument in Synthesis", back: "Incorporating sources that challenge or complicate your position" },
                    { front: "Source Conversation", back: "How sources relate to, support, or contradict each other" },
                    { front: "Signal Phrases", back: "Words that introduce source material (e.g., 'According to,' 'Smith argues')" }
                ],
                summary: `
                    <h3>What Is Synthesis?</h3>
                    <p><span class="key-term">Synthesis</span> combines multiple sources to develop your own argument. It's not simply summarizing sources side by side, but showing how they relate and using them to build something new.</p>

                    <h3>The Writer's Role</h3>
                    <p>In synthesis, you are the guide. Your voice:</p>
                    <ul>
                        <li>Introduces and contextualizes sources</li>
                        <li>Explains how sources support your argument</li>
                        <li>Shows relationships between sources</li>
                        <li>Analyzes significance</li>
                    </ul>

                    <h3>Working with Sources</h3>
                    <ul>
                        <li><span class="key-term">Direct quotes</span>: For powerful or precise language</li>
                        <li><span class="key-term">Paraphrase</span>: For ideas in your own words</li>
                        <li><span class="key-term">Summary</span>: For condensing larger arguments</li>
                    </ul>
                    <p>All require attribution.</p>

                    <h3>Source Evaluation</h3>
                    <p>Evaluate sources for:</p>
                    <ul>
                        <li><span class="key-term">Credibility</span>: Author's expertise and source's reputation</li>
                        <li><span class="key-term">Relevance</span>: Connection to your argument</li>
                        <li><span class="key-term">Currency</span>: Timeliness of information</li>
                        <li><span class="key-term">Bias</span>: Potential limitations in perspective</li>
                    </ul>

                    <h3>Engaging Disagreement</h3>
                    <p>Sources that disagree enrich your argument. Address tensions, explain different perspectives, and use complexity to strengthen your analysis.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Graff, Gerald. "They Say / I Say"; Howard, Rebecca Moore. "Writing Matters"</p>
                    </div>
                `
            },
            {
                id: 7,
                title: "Unit 7: Rhetorical Analysis",
                description: "Analyzing how writers achieve their purposes",
                questions: [
                    {
                        question: "Rhetorical analysis focuses on:",
                        options: [
                            "Summarizing what a text says",
                            "Examining how a text achieves its purpose through rhetorical choices",
                            "Agreeing or disagreeing with the author",
                            "Correcting the author's grammar"
                        ],
                        correct: 1,
                        explanation: "Rhetorical analysis examines how texts work—what strategies, appeals, and techniques writers use to achieve their purposes with their audiences."
                    },
                    {
                        question: "When analyzing a text rhetorically, you should identify:",
                        options: [
                            "Only the thesis statement",
                            "The rhetorical situation, strategies, and their effects",
                            "Spelling errors",
                            "The author's income"
                        ],
                        correct: 1,
                        explanation: "Rhetorical analysis identifies the situation (speaker, audience, purpose, context), the strategies used (appeals, devices, structure), and evaluates their effectiveness."
                    },
                    {
                        question: "A rhetorical analysis thesis should:",
                        options: [
                            "Summarize the text",
                            "Make a claim about how the text works and achieves its purpose",
                            "State whether you agree with the author",
                            "List all the devices used"
                        ],
                        correct: 1,
                        explanation: "A rhetorical analysis thesis makes an arguable claim about how the text works—what strategies it uses and how effectively they achieve the author's purpose."
                    },
                    {
                        question: "When analyzing rhetoric, identifying specific examples serves to:",
                        options: [
                            "Increase word count",
                            "Provide evidence for your claims about how the text works",
                            "Show you read the text",
                            "Summarize the content"
                        ],
                        correct: 1,
                        explanation: "Specific examples from the text serve as evidence supporting your analytical claims. They show readers exactly how the strategies you identify function in context."
                    },
                    {
                        question: "Analyzing the author's tone involves examining:",
                        options: [
                            "Only the volume of speech",
                            "Word choice, syntax, and details that reveal attitude",
                            "The publication date",
                            "The font size"
                        ],
                        correct: 1,
                        explanation: "Tone analysis examines diction, syntax, imagery, and details that convey the author's attitude toward subject and audience. Identifying tone helps explain effect."
                    },
                    {
                        question: "SOAPSTone is an acronym for:",
                        options: [
                            "A cleaning product",
                            "Speaker, Occasion, Audience, Purpose, Subject, Tone",
                            "Summary, Outline, Analysis, Paragraph, Structure, Thesis",
                            "Style, Organization, Argument, Persuasion, Synthesis, Technique"
                        ],
                        correct: 1,
                        explanation: "SOAPSTone is a strategy for rhetorical analysis: Speaker, Occasion, Audience, Purpose, Subject, and Tone—key elements to identify when analyzing any text."
                    },
                    {
                        question: "When discussing rhetorical effectiveness, you should:",
                        options: [
                            "Always say the text is effective",
                            "Evaluate whether strategies achieve the author's purpose with the intended audience",
                            "Focus only on what you liked",
                            "Ignore the audience"
                        ],
                        correct: 1,
                        explanation: "Evaluating effectiveness requires considering whether strategies achieve the author's purpose with the intended audience—not whether you personally liked the text."
                    },
                    {
                        question: "The organization of a text can be analyzed for:",
                        options: [
                            "Nothing relevant",
                            "How structure contributes to meaning and persuasive effect",
                            "Only paragraph length",
                            "The number of pages"
                        ],
                        correct: 1,
                        explanation: "Organizational choices are rhetorical choices. How a text is structured affects how audiences receive and understand the argument—placement of claims, evidence arrangement, etc."
                    },
                    {
                        question: "Analyzing visual rhetoric involves:",
                        options: [
                            "Ignoring images",
                            "Examining how visual elements contribute to meaning and persuasion",
                            "Only describing what you see",
                            "Counting the colors used"
                        ],
                        correct: 1,
                        explanation: "Visual rhetoric analyzes how images, design, layout, and visual elements create meaning and persuade audiences, applying rhetorical concepts to non-text elements."
                    },
                    {
                        question: "Commentary in rhetorical analysis:",
                        options: [
                            "Simply identifies devices",
                            "Explains how and why strategies work to achieve the author's purpose",
                            "Summarizes the text",
                            "Is unnecessary"
                        ],
                        correct: 1,
                        explanation: "Commentary goes beyond identifying strategies to explain how and why they work—connecting specific techniques to their effects and the author's overall purpose."
                    }
                ],
                flashcards: [
                    { front: "Rhetorical Analysis", back: "Examining how a text achieves its purpose through rhetorical choices" },
                    { front: "SOAPSTone", back: "Speaker, Occasion, Audience, Purpose, Subject, Tone—key elements for analysis" },
                    { front: "Rhetorical Strategy", back: "A technique or approach a writer uses to achieve their purpose" },
                    { front: "Effectiveness", back: "Whether strategies successfully achieve the author's purpose with the intended audience" },
                    { front: "Textual Evidence", back: "Specific examples from the text that support analytical claims" },
                    { front: "Commentary", back: "Analysis explaining how and why strategies achieve effects" },
                    { front: "Visual Rhetoric", back: "Analysis of how visual elements create meaning and persuade" },
                    { front: "Structural Analysis", back: "Examining how organization contributes to meaning and effect" },
                    { front: "Shift", back: "A change in tone, style, or focus within a text" },
                    { front: "Rhetorical Choice", back: "A deliberate decision by the author about language, structure, or appeals" }
                ],
                summary: `
                    <h3>What Is Rhetorical Analysis?</h3>
                    <p><span class="key-term">Rhetorical analysis</span> examines how texts work—not what they say, but how they say it. It investigates the strategies writers use to achieve their purposes.</p>

                    <h3>SOAPSTone Framework</h3>
                    <ul>
                        <li><span class="key-term">Speaker</span>: Who is communicating?</li>
                        <li><span class="key-term">Occasion</span>: What prompted this text?</li>
                        <li><span class="key-term">Audience</span>: Who is the intended reader/listener?</li>
                        <li><span class="key-term">Purpose</span>: What does the speaker want to accomplish?</li>
                        <li><span class="key-term">Subject</span>: What is the topic?</li>
                        <li><span class="key-term">Tone</span>: What is the speaker's attitude?</li>
                    </ul>

                    <h3>Writing Rhetorical Analysis</h3>
                    <p>Effective analysis:</p>
                    <ul>
                        <li>Makes claims about how the text works</li>
                        <li>Provides specific textual evidence</li>
                        <li>Explains how strategies achieve effects</li>
                        <li>Evaluates effectiveness for intended audience</li>
                    </ul>

                    <h3>Beyond Identification</h3>
                    <p>Strong analysis moves beyond identifying devices to explaining their function. Don't just name "metaphor"—explain how that specific metaphor creates meaning and advances the author's purpose.</p>

                    <h3>Evaluating Effectiveness</h3>
                    <p>Consider whether strategies work for the intended audience and purpose—not whether you personally agree. A text can be rhetorically effective even if you disagree with its argument.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Crowley, Sharon. "Ancient Rhetorics for Contemporary Students"; Selzer, Jack. "Rhetorical Analysis"</p>
                    </div>
                `
            },
            {
                id: 8,
                title: "Unit 8: Argumentation",
                description: "Developing and defending your own arguments",
                questions: [
                    {
                        question: "An effective argumentative thesis:",
                        options: [
                            "States an obvious fact",
                            "Takes a debatable position that requires support",
                            "Asks a question",
                            "Summarizes sources"
                        ],
                        correct: 1,
                        explanation: "An argumentative thesis takes a position on a debatable issue—something that requires evidence and reasoning to support because reasonable people could disagree."
                    },
                    {
                        question: "In argumentation, concession involves:",
                        options: [
                            "Giving up your argument",
                            "Acknowledging valid points in opposing arguments",
                            "Ignoring counterarguments",
                            "Using only emotional appeals"
                        ],
                        correct: 1,
                        explanation: "Concession acknowledges valid points in opposing views, demonstrating fairness and strengthening credibility while maintaining your overall position."
                    },
                    {
                        question: "Refutation in argumentation means:",
                        options: [
                            "Repeating your thesis",
                            "Showing why counterarguments are flawed or less compelling",
                            "Agreeing with opponents",
                            "Avoiding opposing views"
                        ],
                        correct: 1,
                        explanation: "Refutation directly addresses counterarguments, explaining why opposing views are flawed, incomplete, or less compelling than your position."
                    },
                    {
                        question: "Rogerian argument emphasizes:",
                        options: [
                            "Attacking opponents",
                            "Finding common ground and mutual understanding",
                            "Ignoring audience",
                            "Using only logos"
                        ],
                        correct: 1,
                        explanation: "Rogerian argument, developed by Carl Rogers, emphasizes empathy, understanding opposing views, and finding common ground before presenting your position."
                    },
                    {
                        question: "The Toulmin model includes:",
                        options: [
                            "Only claims",
                            "Claim, grounds (evidence), warrant, backing, qualifier, and rebuttal",
                            "Only ethos, pathos, logos",
                            "Introduction, body, conclusion"
                        ],
                        correct: 1,
                        explanation: "Toulmin's model analyzes arguments through claim, grounds (evidence), warrant (reasoning), backing (support for warrant), qualifier (limitations), and rebuttal."
                    },
                    {
                        question: "A warrant in the Toulmin model is:",
                        options: [
                            "The main claim",
                            "The assumption connecting evidence to claim",
                            "A type of evidence",
                            "The conclusion"
                        ],
                        correct: 1,
                        explanation: "A warrant is the underlying assumption or principle that connects evidence to claim—the reasoning that explains why the evidence supports the conclusion."
                    },
                    {
                        question: "When addressing opposing arguments, effective writers:",
                        options: [
                            "Ignore them completely",
                            "Present them fairly before refuting or conceding",
                            "Misrepresent them to make them easier to attack",
                            "Only mention obviously weak arguments"
                        ],
                        correct: 1,
                        explanation: "Effective argumentation presents opposing views fairly—representing them accurately before addressing them through refutation or concession. This builds credibility."
                    },
                    {
                        question: "A call to action in an argument:",
                        options: [
                            "Is never appropriate",
                            "Urges the audience to do something specific",
                            "Should be vague",
                            "Appears only in the introduction"
                        ],
                        correct: 1,
                        explanation: "A call to action urges readers to take specific action. It's particularly effective in policy arguments or when the writer wants to motivate change."
                    },
                    {
                        question: "Evidence in argumentation should be:",
                        options: [
                            "All from one source",
                            "Varied, relevant, and sufficient to support claims",
                            "Only statistical",
                            "Optional"
                        ],
                        correct: 1,
                        explanation: "Strong arguments use varied evidence types (statistics, examples, expert testimony), ensure evidence is relevant to claims, and provide sufficient support."
                    },
                    {
                        question: "The conclusion of an argument should:",
                        options: [
                            "Introduce new evidence",
                            "Reinforce the thesis while leaving a lasting impression",
                            "Simply repeat the introduction",
                            "List all sources used"
                        ],
                        correct: 1,
                        explanation: "Conclusions should reinforce the main argument and leave readers with a strong final impression—perhaps through a call to action, broader implications, or memorable statement."
                    }
                ],
                flashcards: [
                    { front: "Argumentation", back: "The process of developing and defending a position with evidence and reasoning" },
                    { front: "Concession", back: "Acknowledging valid points in opposing arguments" },
                    { front: "Refutation", back: "Showing why counterarguments are flawed or less compelling" },
                    { front: "Rogerian Argument", back: "An approach emphasizing common ground and mutual understanding" },
                    { front: "Toulmin Model", back: "Analyzes arguments through claim, grounds, warrant, backing, qualifier, rebuttal" },
                    { front: "Warrant", back: "The assumption or principle connecting evidence to claim" },
                    { front: "Call to Action", back: "Urging the audience to take specific action" },
                    { front: "Position", back: "The stance or viewpoint the writer argues for" },
                    { front: "Evidence Variety", back: "Using multiple types of evidence (statistics, examples, testimony)" },
                    { front: "Argumentative Structure", back: "How claims, evidence, and reasoning are organized in an argument" }
                ],
                summary: `
                    <h3>Building Arguments</h3>
                    <p>Argumentation develops and defends positions through:</p>
                    <ul>
                        <li>Clear, debatable <span class="key-term">thesis</span></li>
                        <li>Varied, relevant <span class="key-term">evidence</span></li>
                        <li>Sound <span class="key-term">reasoning</span> connecting evidence to claims</li>
                        <li>Engagement with <span class="key-term">counterarguments</span></li>
                    </ul>

                    <h3>Addressing Opposition</h3>
                    <ul>
                        <li><span class="key-term">Concession</span>: Acknowledge valid opposing points</li>
                        <li><span class="key-term">Refutation</span>: Show why counterarguments are less compelling</li>
                    </ul>

                    <h3>The Toulmin Model</h3>
                    <ul>
                        <li><span class="key-term">Claim</span>: Your position</li>
                        <li><span class="key-term">Grounds</span>: Evidence supporting the claim</li>
                        <li><span class="key-term">Warrant</span>: Reasoning connecting evidence to claim</li>
                        <li><span class="key-term">Backing</span>: Support for the warrant</li>
                        <li><span class="key-term">Qualifier</span>: Limitations on the claim</li>
                        <li><span class="key-term">Rebuttal</span>: Exceptions and responses</li>
                    </ul>

                    <h3>Rogerian Approach</h3>
                    <p><span class="key-term">Rogerian argument</span> seeks common ground: understand opposing views, find shared values, then present your position as a solution both sides can accept.</p>

                    <h3>Effective Conclusions</h3>
                    <p>Strong conclusions reinforce your argument and may include calls to action, broader implications, or memorable final statements.</p>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course Description; Toulmin, Stephen. "The Uses of Argument"; Rogers, Carl. "On Becoming a Person"</p>
                    </div>
                `
            },
            {
                id: 9,
                title: "Unit 9: Exam Preparation",
                description: "Strategies for the AP English Language exam",
                questions: [
                    {
                        question: "The AP English Language exam includes:",
                        options: [
                            "Only multiple choice questions",
                            "Multiple choice questions and three free-response essays",
                            "Only essays",
                            "An oral presentation"
                        ],
                        correct: 1,
                        explanation: "The AP Lang exam has two sections: multiple choice questions about reading passages and three free-response essays (synthesis, rhetorical analysis, and argument)."
                    },
                    {
                        question: "The synthesis essay requires you to:",
                        options: [
                            "Summarize all sources equally",
                            "Develop an argument using evidence from multiple provided sources",
                            "Ignore the provided sources",
                            "Analyze the rhetoric of the sources"
                        ],
                        correct: 1,
                        explanation: "The synthesis essay asks you to develop your own argument on a given topic, incorporating evidence from at least three of the provided sources to support your position."
                    },
                    {
                        question: "The rhetorical analysis essay asks you to:",
                        options: [
                            "Agree or disagree with the author",
                            "Analyze how the author uses rhetorical strategies to achieve a purpose",
                            "Summarize the passage",
                            "Write your own version of the text"
                        ],
                        correct: 1,
                        explanation: "The rhetorical analysis essay requires analyzing how an author uses rhetorical strategies—appeals, devices, structure—to achieve their purpose with their audience."
                    },
                    {
                        question: "The argument essay requires you to:",
                        options: [
                            "Use outside sources",
                            "Develop and support your own position on a given issue",
                            "Analyze someone else's argument",
                            "Write a narrative"
                        ],
                        correct: 1,
                        explanation: "The argument essay asks you to take a position on an issue and support it with evidence from your own knowledge, experience, and observations—no sources are provided."
                    },
                    {
                        question: "Time management on the AP exam is important because:",
                        options: [
                            "It is not really important",
                            "You must complete multiple tasks within limited time",
                            "You can take as long as you want",
                            "Only the essays are timed"
                        ],
                        correct: 1,
                        explanation: "Time management is crucial: 60 minutes for multiple choice, then about 40 minutes suggested for each of the three essays. Planning ensures completion."
                    },
                    {
                        question: "Before writing an AP essay, you should:",
                        options: [
                            "Begin writing immediately",
                            "Read the prompt carefully and plan your response",
                            "Skip planning to save time",
                            "Write the conclusion first"
                        ],
                        correct: 1,
                        explanation: "Taking time to read prompts carefully, analyze requirements, and plan your response leads to better organized, more effective essays than rushing to write."
                    },
                    {
                        question: "A high-scoring AP essay typically:",
                        options: [
                            "Avoids taking a position",
                            "Presents sophisticated analysis with specific evidence and clear reasoning",
                            "Uses complex vocabulary regardless of clarity",
                            "Summarizes without analysis"
                        ],
                        correct: 1,
                        explanation: "High-scoring essays demonstrate sophisticated thinking, use specific evidence effectively, explain reasoning clearly, and address complexity rather than oversimplifying."
                    },
                    {
                        question: "When using sources in the synthesis essay:",
                        options: [
                            "Quote every source extensively",
                            "Integrate evidence smoothly while maintaining your own voice",
                            "Summarize sources one by one",
                            "Avoid citing sources"
                        ],
                        correct: 1,
                        explanation: "Effective synthesis integrates source material smoothly, using it as evidence for your argument while maintaining your own voice and perspective as guide."
                    },
                    {
                        question: "For multiple choice questions, effective strategies include:",
                        options: [
                            "Answering randomly",
                            "Reading passages carefully and eliminating wrong answers",
                            "Spending equal time on all questions",
                            "Skipping the passages"
                        ],
                        correct: 1,
                        explanation: "Effective strategies include reading passages carefully, returning to the text for evidence, and eliminating clearly wrong answers to improve odds on difficult questions."
                    },
                    {
                        question: "The AP scoring rubric values:",
                        options: [
                            "Length above all else",
                            "Thesis, evidence, commentary, and sophistication",
                            "Only correct grammar",
                            "Personal opinion"
                        ],
                        correct: 1,
                        explanation: "AP rubrics evaluate thesis (clear and defensible), evidence (specific and relevant), commentary (explaining significance), and sophistication (nuanced thinking)."
                    }
                ],
                flashcards: [
                    { front: "Synthesis Essay", back: "Develop your own argument using evidence from multiple provided sources" },
                    { front: "Rhetorical Analysis Essay", back: "Analyze how an author uses strategies to achieve their purpose" },
                    { front: "Argument Essay", back: "Develop and support your own position on a given issue" },
                    { front: "AP Rubric Categories", back: "Thesis, evidence, commentary, and sophistication" },
                    { front: "Time Management", back: "Approximately 60 minutes for MC, 40 minutes per essay" },
                    { front: "Planning", back: "Taking time to read prompts and organize before writing" },
                    { front: "Evidence Integration", back: "Incorporating sources smoothly while maintaining your own voice" },
                    { front: "Sophistication", back: "Demonstrating nuanced thinking and addressing complexity" },
                    { front: "Thesis Requirements", back: "Must be defensible, specific, and address the prompt" },
                    { front: "Commentary", back: "Analysis explaining how evidence supports your claims" }
                ],
                summary: `
                    <h3>AP English Language Exam Format</h3>
                    <ul>
                        <li><span class="key-term">Section I</span>: Multiple choice (45 questions, 60 minutes)</li>
                        <li><span class="key-term">Section II</span>: Free response (3 essays, 2 hours 15 minutes)</li>
                    </ul>

                    <h3>The Three Essays</h3>
                    <ol>
                        <li><span class="key-term">Synthesis</span>: Develop an argument using provided sources</li>
                        <li><span class="key-term">Rhetorical Analysis</span>: Analyze how a text achieves its purpose</li>
                        <li><span class="key-term">Argument</span>: Support your own position on an issue</li>
                    </ol>

                    <h3>Scoring Rubric Elements</h3>
                    <ul>
                        <li><span class="key-term">Thesis</span>: Defensible claim responding to the prompt</li>
                        <li><span class="key-term">Evidence/Support</span>: Specific, relevant evidence</li>
                        <li><span class="key-term">Commentary</span>: Analysis explaining significance</li>
                        <li><span class="key-term">Sophistication</span>: Nuanced, complex thinking</li>
                    </ul>

                    <h3>Strategies for Success</h3>
                    <ul>
                        <li>Read prompts and passages carefully</li>
                        <li>Plan before writing</li>
                        <li>Use specific evidence</li>
                        <li>Explain your reasoning</li>
                        <li>Address complexity and counterarguments</li>
                        <li>Manage time effectively</li>
                    </ul>

                    <h3>Common Pitfalls to Avoid</h3>
                    <ul>
                        <li>Summarizing instead of analyzing</li>
                        <li>Listing devices without explaining effect</li>
                        <li>Ignoring the prompt's specific requirements</li>
                        <li>Running out of time</li>
                    </ul>

                    <div class="sources">
                        <h4>Sources</h4>
                        <p>College Board AP English Language Course and Exam Description; AP Central Scoring Guidelines; College Board Sample Responses</p>
                    </div>
                `
            }
        ]
    }
];
