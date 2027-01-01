import { GalleryCard, ImageCard, ImageLink, SourceLink, TextCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p style={{ fontSize: '1.15em' }}>
        <em>
          A new technology allows for the telepathic projection of thoughts.
          <br />
          As we are creatures of convenience, speech becomes obsolete.
        </em>
      </p>
      <p className="not-spaced">
        <em>They Talk</em> is an experimental science fiction short film that attempts to explore and exhibit
        this concept in multiple dimensions and ideas. We wanted to explore the ways this concept of such an
        advanced technology could shape the world and people's lives. In this short film, we bring the viewer
        into the mental conversation between two ordinary people, and their thoughts and feelings about the
        world as they know it. The short film uses a combination of narration and subtitles to convey
        conscious and subconscious communication, as well as other technical techniques to experience this
        concept.
      </p>
      <p className="sub">
        This project was created with <a href="https://www.linkedin.com/in/akapx/" target="_blank">
          Adela Kapuścińska
        </a>
        , starring <a href="https://daryakharabi.com/" target="_blank">
          Darya Kharabi
        </a>
        , <a href="https://www.linkedin.com/in/eleutherado/" target="_blank">
          Emilio Vargas
        </a>
        , with <a href="https://www.vidyavinnakota.com/resume" target="_blank">
          Vidya Vinnakota
        </a>
        , <a href="https://www.linkedin.com/in/hai-duy-tran/" target="_blank">
          Michael Tran
        </a> and <a href="https://tatyanade.github.io/portfolio//about.html" target="_blank">
          Tatyana Mustakos
        </a> as extras.
      </p>
      <Video name="film" ratio="1920/1080" title="They Talk (Student Short Film)" spaced />
      <h2 className="spaced">Technical Challenges</h2>
      <p>
        The most difficult part of making this project was figuring out how to convey the concept of
        simultaneous, near-instantaneous, multi-threaded mental communication using the film medium, and
        maintaining the balance between art film and watchable content.
      </p>
      <p className="not-spaced">
        Because mental communication by definition removes the need to speak, this technically speeds up
        people's ability to converse, bringing it to a near instant back-and-forth pace between two
        participants. When you consider the fact that our thoughts are multi-dimensional, meaning one moment
        might have multiple thoughts at the same time, we knew that this film had to convey at least two
        levels of communication. We settled on narrating the characters' conscious thoughts and conversations,
        while using subtitles to simultaneously convey their sub-conscious, "reaction" thoughts. These can
        include things like involuntary judgements, asides, and impressions.
      </p>
      <p className="not-spaced">
        Aside from communication, the film also had a few other technical aspects that we focused on, such as
        an interest in <a href="#vignettes">injecting a few side stories into the film</a> as "vignettes" of
        some unrelated lifestyles and characters, the concept of <a href="#intro">near-instant mental "download of information"</a>, <a href="#locs">finding the right locations</a> for all of our scenes, and <a href="#blinks">subconsious flashes</a> of memories or images.
      </p>
      <GalleryCard
        images={['ab1.jpeg', 'ab2.jpeg', 'ab3.jpeg', 'ab4.jpeg', 'ab5.jpeg', 'ab6.jpeg', 'ab7.jpeg']}
        textFirst
      >
        <h3>Visualizing a Conversation</h3>
        <p>
          The bulk of the film focuses on the conversation between two ordinary citizens of this advanced
          society. They converse entirely using conscious and subconscious communication thanks to this
          advanced technology. We had to <a href="#script">design the script</a> to allow for a multi-level
          dialogue structure:
        </p>
        <ul>
          <li>
            <b>Conscious thought</b>&nbsp;&nbsp;|&nbsp;&nbsp;the main thoughts and conversation, is a
            narration by the actor.
          </li>
          <li>
            <b>Subconscious thought</b>&nbsp;&nbsp;|&nbsp;&nbsp;involuntary thoughts, judgements, emotions and
            impressions, are in the form of subtitles. These often correlate directly with the main dialogue.
          </li>
          <li>
            <b>Memories and imagination</b>&nbsp;&nbsp;|&nbsp;&nbsp;these are demonstrated using <a href="#blinks">overlayed images that only last a frame or two</a>, which we call "blinks."
          </li>
        </ul>
        <p>
          This scene was <ImageLink image="ab5">filmed using three cameras</ImageLink>, and every action by
          the actor (such as where to look, when to touch the coffee, etc) was <a href="https://youtu.be/PuoiMyozX3M?t=423" target="_blank">
            called out and directed
          </a> by Adela and myself, which we had <a href="https://youtu.be/PuoiMyozX3M?t=348" target="_blank">
            planned out earlier
          </a>
          . The scene was filmed in the back of <a href="https://www.facebook.com/61c-Cafe-134109396621241/" target="_blank">
            61C Café
          </a> in Squirrel Hill.
        </p>
      </GalleryCard>
      <p id="vignettes">
        We developed this concept of <b>vignettes</b>, meaning little side-stories, that were meant to be
        short anecdotes depicting the various applications and effects of this technology and within this
        world. By interspersing these short stories throughout the main coffee shop scene, they were meant to
        be a strong story telling piece that both sets exposition, gives a break to the dialogue-intense main
        scene, and give us the opportunity to use other ideas for stories within this concept we may have also
        wanted to tell, but couldn't flesh out into a full film.
      </p>
      <p className="not-spaced">
        You can view our draft of ideas for vignettes, which include stories depicting corporate world and
        privacy, bio-hacking risks, conflict and violence, generational and age gaps, and exploring the <a href="#natives">concept of the "Near Natives"</a>. Some of these ideas came to us as we scouted for
        filming locations, inspiring us and guiding us. For the rest of the vignettes, we scouted for
        locations specific to our ideas. We <a href="#locs">discovered a lot of cool locations</a>, and sadly
        were only able to use a few due to our cut-back script.
      </p>
      <GalleryCard
        images={[
          'cameras1.jpeg',
          'cameras2.jpeg',
          'cameras3.jpeg',
          'cameras4.jpeg',
          'xyz1.jpeg',
          'xyz2.jpeg',
        ]}
        id="intro"
      >
        <h3>Technical Challenges Filming the Intro</h3>
        <p>
          The introductory scene, which was originally supposed to be the first of 4-5 vignettes but ended up
          the sole one, was the most technically challenging aspect of the film. In <a target="_blank" href="https://youtu.be/PuoiMyozX3M?t=99">
            one particular moment
          </a>
          , the viewer is taken into a moment in the thoughts of one of the characters as he "syncs" his
          thoughts with the social media network, then quickly over to another character's thoughts.
        </p>
        <p>
          We tried to visualize how this telepathic "download" of massive amounts of information from the
          social networks takes place instantly (like a thought that has just occured, or a long lost memory
          that was just remembered). In order to show this, we slowed the footage down as slow as we could, to
          take the viewer "into that instant." Then, the most complex part, I wanted to have the shot zoom out
          from his "head space," pan over and zoom into a new character's "head space" all within that super
          slow motion moment. I think the effect was achieved successfully, with the help of a <ImageLink image="cameras2">stabilizer camera mount</ImageLink> and <a target="_blank" href="https://revisionfx.com/products/twixtor/">
            Twixtor software
          </a>
          .
        </p>
        <p>
          Another (more general) challenge was, of course, that we needed to make sure to develop a clear
          example of what this futuristic concept was, and how this film would progress, so that the audience
          isn't confused when the main scene takes place. Introducing the audience to this concept within a
          few minutes, without much exposition, was difficult and I'm not quite sure it ended up the best it
          could have been.
        </p>
      </GalleryCard>
      <SourceLink
        href="/assets/media/indie/theytalk/vignettes.docx"
        title="View the draft vignettes script"
        icon="doc"
        right
      />
      <GalleryCard
        images={[
          'exploring1.jpeg',
          'exploring23.jpg',
          'exploring2.jpeg',
          'exploring3.jpeg',
          'exploring4.jpeg',
          'exploring5.jpeg',
          'exploring6.jpeg',
          'exploring7.jpeg',
          'exploring8.jpeg',
          'exploring9.jpeg',
          'exploring10.jpeg',
          'exploring11.jpeg',
          'exploring12.jpeg',
          'exploring13.jpeg',
          'exploring14.jpeg',
          'exploring15.jpeg',
          'exploring16.jpeg',
          'exploring17.jpeg',
          'exploring18.jpeg',
          'exploring19.jpeg',
          'exploring20.jpeg',
          'exploring21.jpeg',
          'exploring22.jpeg',
        ]}
        textFirst
        id="locs"
      >
        <h3>Location Scouting and Exploration</h3>
        <p>
          I really enjoyed this part of the project. I used this opportunity to <a href="https://youtu.be/PuoiMyozX3M?t=27" target="_blank">
            explore locations I have never been to, both on and off campus
          </a>
          , by walking, using the bus, and renting a car to randomly drive around Pittsburgh at night.
        </p>
      </GalleryCard>
      <ImageCard image="editing4.jpeg">
        <h3>Color Correction</h3>
        <p>
          This project was one of my first serious attempts at learning and using color correction to create a
          more professional final product and finalize our vision for this short film. In <ImageLink image="editing4">this example</ImageLink>, we wanted a white, clean futuristic
          metropolis, with lots of whites and cool tones with blues and greens.
        </p>
      </ImageCard>
      <ImageCard image="xyz4.jpeg" right>
        <h3>Recording Audio</h3>
        <p>
          In order to have studio-quality audio when on the field, we learned a trick where recording under
          cloth can provide cleaner, professional audio even with just an iPhone. You can watch us recording
          audio <a href="https://youtu.be/PuoiMyozX3M?t=290" target="_blank">
            in this section
          </a> of the <em>Making Of</em> video.
        </p>
      </ImageCard>
      <Video name="making-of" ratio="1920/1080" title="They Talk: Making Of" spaced />
      <p className="sub mute ta-right">
        A compilation of our experiments, planning, explorations and filming process.
      </p>
      <h2 className="spaced" id="brainstorming">
        Brainstorming the Concept
      </h2>
      <p id="planning">
        We spent weeks brainstorming, researching and discussing this concept of telepathic projection of
        thoughts for communication and connection purposes, and all the ways such a society might be different
        from ours. We came up with <a href="#futures">a few different "steps" of history</a> for this concept,
        ranging from now to the far future, and settled on making the film about two people from a time when
        everyone has been "implanted" with this technology, but it is still new for many people (perhaps only
        10-20 years of mainstream adoption of the tech).
      </p>
      <TextCard textId="blinks">
        <h3>Characters</h3>
        <p>
          <b>Namo</b>&nbsp;&nbsp;|&nbsp;&nbsp;educator and interpreter/guide for Near Natives at the
          Polytechniq
        </p>
        <p>
          <b>Luus</b>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;researcher working for the Subsupplier
        </p>
      </TextCard>
      <p>
        This technology allows for instant transfer of thoughts, feelings, images and impressions to those
        around you, and others around the world (through an infrastructure like "the cloud"). Some immediate
        side effects from the adoption of the technology are...
      </p>
      <ul className="not-spaced">
        <li>loss of body language and facial expressions (due to the instantaneous function).</li>
        <li>
          emotional damage, trauma, mental institutionalization, etc, for early adopters or "sensitive" people
          (people are exposed to unfiltered nasty or hurtful thoughts of others).
        </li>
        <li>
          changes in understandings for basic emotions, such as grief or jealousy (exposed to a more raw, true
          expression of feelings between people).
        </li>
        <li>
          during the transition to a telepathic society, those who weren't implanted yet became more and more
          a minority, and therefore struggled more and more to talk to people and get things done, like
          ordering food or travelling.
        </li>
        <li>
          the definition of the <em>"Mutes"</em>: those who choose to shut down or remove their implants, rid
          ability to project thoughts, embracing the inability to communicate with the society around them;
          "trapped alone in their heads" again. They are an outcast society, and essentially homeless and
          excluded.
        </li>
      </ul>
      <p className="not-spaced">
        Not all effects of the technology are negative, though, as it also worked in many ways as intended;
        society became more transparent, for there was better communication across countries and groups, less
        misunderstandings (but arguments and disagreements continue, as we naturally will always have our own
        opinions). People could keep track of their social groups' activities more instantly (like social
        media), which left more time for activities (as opposed to the number of hours people spend every day
        on average on their phones today, mindlessly scrolling).
      </p>
      <p className="not-spaced" id="natives">
        Luus and Namo discuss a range of topics including observations and worries about the youth, next
        generations, and the direction of their society. They bring up the <em>"Near Natives"</em>, which are
        the next generation that were implanted at birth and grew up without ever knowing non-telepathic
        communication. This generation do not know language as we know it, so they struggle to formulate
        sentences and words; they have evolved to communicate solely through impressions and feelings, and can
        "see"/know concepts even without understanding them at a young age. This is what they call <em>"shortspeak"</em>, a non-linear, structure-less, language-less projection of thoughts, which is
        even faster than communicating sentences telepathically. This generation has expanded cognitive
        potential through wider multi-tasking capabilities and fluid communication, but shortspeak has made it
        more difficult to communicate with older generations.
      </p>
      <p className="not-spaced">
        Luus and Namo wondered and worried what the <em>"posthuman"</em>, or <em>"transhuman"</em> might look
        like; this is an evolution from Near Natives to a form rejecting all conventional communication and
        societal structure, with the goal of becoming a new form of humanity with a higher collective mental
        state. Esoteric cosmology, superconscious state, transcendental consciousness, mind-melding, hive
        mind; a step away from "the individual" and uniqueness, towards a more homogeneous society, flattened
        (and shared) intelligence with a more complex structure than a single mind can imagine. Communication
        and problem solving through simultaneous, multi-threaded cognitive processes. A diverse,
        self-multiplying global thought database could be implemented, a place to share all mental states of
        everyone, like the internet but for accessing minds instead of websites.
      </p>
      <SourceLink
        href="/assets/media/indie/theytalk/brainstorming.mp3"
        title="Listen to a brainstorming session"
        data-track="Brainstorming Session"
        icon="media"
      />
      <ImageCard image="editing2.jpeg" right textId="blinks">
        <h3>Blinks</h3>
        <p>
          Blinks what we call the visualization of flashes of memories or images by the characters in the
          film. Whether we realize or not, much of our thoughts conjure images of whatever it is we are
          thinking or talking about. We wanted to display that by flashing images on screen of what that
          character was visualizing at that moment, such as <ImageLink image="editing2">a flash of coffee when talking about coffee</ImageLink>. Blinks only
          last a frame or two in our final edit.
        </p>
      </ImageCard>
      <SourceLink
        href="/assets/media/indie/theytalk/script.docx"
        title="Read the final script"
        icon="doc"
        id="script"
      />
      <GalleryCard
        images={[
          'dialogue.jpeg',
          'dialogue2.jpeg',
          'doodles.jpeg',
          'graph.jpeg',
          'notes1.jpg',
          'notes2.jpg',
          'notes3.jpg',
          'notes4.jpg',
          'notes5.jpg',
          'notes6.jpg',
          'notes7.jpg',
          'storyboard1.jpg',
          'storyboard2.jpg',
          'storyboard3.jpg',
        ]}
        textFirst
      >
        <h3>Sketches, Notes and Storyboards</h3>
      </GalleryCard>
      <h2 className="spaced" id="experiments">
        Experiments
      </h2>
      <p>
        We tried many various experiments to get into the mindset of telecommunication. We attempted
        improvisational roleplaying, when our film idea was to be an improvised conversation between two
        actors.
      </p>
      <Video name="roleplay" ratio="1280/720" title="Roleplay Experiment | They Talk Behind the Scenes" spaced />
      <p>
        We also played a few rounds of impulsive communication to mimic instant telepathic communication of
        any immediate reactions, responses and feelings. We would say the first thing that came to our mind,
        trying not to let there be any pause or "empty air." Afterwards, we'd transcribe our dialogue and fill
        in any subconscious reactions or thoughts we may have had but didn't verbally convey. The experiments
        were quite fun and revealed some key clues towards the powers and problems of unfiltered communication
        a society could have with this technology.
      </p>
      <p className="sub">
        You can listen to experiments <a href="/assets/media/indie/theytalk/experiment1.mp3" target="_blank" data-track="Experiment 1">
          1
        </a>
        , <a href="/assets/media/indie/theytalk/experiment2.mp3" target="_blank" data-track="Experiment 2">
          2
        </a>
        , <a href="/assets/media/indie/theytalk/experiment3.mp3" target="_blank" data-track="Experiment 3">
          3
        </a>
        , <a href="/assets/media/indie/theytalk/experiment4.mp3" target="_blank" data-track="Experiment 4">
          4
        </a>
        , <a href="/assets/media/indie/theytalk/experiment5.mp3" target="_blank" data-track="Experiment 5">
          5
        </a> and <a href="/assets/media/indie/theytalk/experiment6.mp3" target="_blank" data-track="Experiment 6">
          6
        </a>
        . You can also read the transcriptions <a target="_blank" href="/assets/media/indie/theytalk/experiments1.docx">
          here
        </a> and <a target="_blank" href="/assets/media/indie/theytalk/experiments2.docx">
          here
        </a>
        .
      </p>
      <h2 className="spaced">Assignment &amp; References</h2>
      <p>
        This project was created as a final project for our Experimental Science Fiction studio, organized by
        Professor <a href="https://suziesilver.com/" target="_blank">
          Suzie Silver
        </a> (a sci-fi enthusiast and experimental video artist). The project spanned several months, revolving
        around <a href="#planning">planning</a>, <a href="#locs">location scouting</a>, <a href="#intro">filming</a>, and <ImageLink image="editing1">editing</ImageLink>. It also involved
        countless hours of <a href="#references">research</a>, <a href="#brainstorming">brainstorming</a> and <a href="#experiments">thought experiments</a> with my partner Adela. We also met with <a target="_blank" href="https://www.linkedin.com/in/awiscomb/">
          Ph.D. Candidate Avery J. Wiscomb
        </a>
        , who has done significant work in the field of telepathy and other futuristic concepts. Ultimately,
        the project deadline forced us to cut corners in our production plans, particularly in cancelling all
        but one of our <a href="#vignettes">vignettes</a>.
      </p>
      <ImageCard image="editing1.jpeg">
        <h3>Editing in the Studio</h3>
      </ImageCard>
      <p id="futures">
        We had a few versions of what the time period our film would take place in would be, as outlined <a href="#proposal">in the proposal.</a> They included:
      </p>
      <ul>
        <li>
          <b>Present</b>&nbsp;&nbsp;|&nbsp;&nbsp;A filming of improvised conversation between two actors,
          discussing a new technology coming out (pre-implementation) and they hypothetical implications of
          the technology when released to society.
        </li>
        <li>
          <b>Near Future</b>&nbsp;&nbsp;|&nbsp;&nbsp;A mixed film comprised of a scripted conversation between
          two people communicating through thought form (post-implementation), and multiple short stories of
          people already living in this reality (more visual than dialogue-driven). The conversation scenes
          would focus on considerations and thoughts of the immediate future, hopes and fears of this
          technology, and show a discrepency between voice-over dialogue and the actual body language of the
          actors. The short stories would focus on exploring various day-to-day perspectives of those who live
          with this technology.
        </li>
        <li>
          <b>Far Future</b>&nbsp;&nbsp;|&nbsp;&nbsp;A scripted conversation between two actors discussing the
          current world reality: that cultural/national identities are no more, social classes have formed
          based on thoughts/biases, and a new form of conflict rises.
        </li>
      </ul>
      <p />
      <SourceLink
        href="/assets/media/indie/theytalk/proposal.docx"
        title="View the project proposal"
        icon="doc"
        right
        id="proposal"
      />
      <blockquote className="col" id="references">
        <div className="code-window">
          <pre>
            <div
              className="srclink"
              style={{
                textDecoration: 'underline',
                color: 'white',
                fontSize: '1.2em',
                marginTop: '0',
                marginBottom: '0',
              }}
            >
              Films / Shows Recommended by Professor Suzie Silver
            </div>
            {`
> Sense8 (connected strangers from around the world are potentially an evolutionary development, Netflix) Certainly the most radical and potentially utopian of all of the following examples. Offers an alternative to being a single self and the incredible loneliness everyone experiences. You should probably start here.
> Brainstorm
> Dreamscape
> Scanners
> The Fury (1978)
> The Sender (1982)
> Deanna Troy in Star Trek: Next Generation
> The Borg (in Star Trek, multiple series and movies)
> Carrie (Telekinesis)
`}
            <div
              className="srclink"
              style={{
                textDecoration: 'underline',
                color: 'white',
                fontSize: '1.2em',
                marginTop: '15px',
                marginBottom: '0',
              }}
            >
              Relevant news, articles and more
            </div>
            {`
> `}
            <a
              target="_blank"
              href="https://www.smithsonianmag.com/innovation/scientists-prove-that-telepathic-communication-is-within-reach-180952868/"
            >
              Smithsonian Magazine
            </a>
            {`
> `}
            <a target="_blank" href="https://web.archive.org/web/20170923044243/http://serendip.brynmawr.edu/exchange/jingber/speech-and-thought">
              Speech &amp; Thought
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.theguardian.com/science/blog/2014/aug/21/science-little-voice-head-hearing-voices-inner-speech"
            >
              Talking to Ourselves: A little voice in our head
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.theatlantic.com/science/archive/2016/11/figuring-out-how-and-why-we-talk-to-ourselves/508487/"
            >
              The Atlantic
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.theguardian.com/lifeandstyle/2017/aug/06/we-are-what-we-say-how-thoughts-and-speech-shape-our-wellbeing"
            >
              The Guardian
            </a>
            {`

On LOT
> `}
            <a target="_blank" href="https://web.archive.org/web/20190105184724/http://host.uniroma3.it/progetti/kant/field/lot.html">
              Kant: LOT
            </a>
            {`
> `}
            <a target="_blank" href="https://mitpress.mit.edu/books/language-thought">
              MIT Press: LOT
            </a>
            {`

On LOTH
> `}
            <a
              target="_blank"
              href="https://www.oxfordbibliographies.com/view/document/obo-9780195396577/obo-9780195396577-0151.xml"
            >
              Oxford: LOTH
            </a>
            {`
> `}
            <a target="_blank" href="https://plato.stanford.edu/entries/language-thought/">
              Stanford.edu: Language of Thought Hypothesis (LOTH)
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://ndpr.nd.edu/news/the-language-of-thought-a-new-philosophical-direction-2/"
            >
              Notre Dame: LOTH
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://timjohnneal.wordpress.com/2013/11/07/the-language-of-thought-hypothesis/"
            >
              TimJohnNeal: LOTH
            </a>
            {`
> `}
            <a target="_blank" href="http://www.iep.utm.edu/lot-hypo/">
              LOTH-HYPO
            </a>
            {`

> `}
            <a
              target="_blank"
              href="https://www.sciencedirect.com/topics/neuroscience/language-of-thought-hypothesis"
            >
              The Relevance of Language to Thought
            </a>
            {`
> `}
            <a target="_blank" href="https://en.wikipedia.org/wiki/Language_of_thought_hypothesis">
              Language of thought hypothesis
            </a>
            {`
> `}
            <a target="_blank" href="https://en.wikiversity.org/wiki/Psycholinguistics/Language_and_Thought">
              Psycholinguistics: Language and Thought
            </a>
            {`

> `}
            <a
              target="_blank"
              href="https://philosophy.stackexchange.com/questions/22927/what-is-the-difference-between-jerry-fodors-lot-and-wittgensteins-picture-theo"
            >
              Jerry Fodor -- Wittgenstein
            </a>
            {`

Equivalence
> `}
            <a
              target="_blank"
              href="https://www.theatlantic.com/politics/archive/2013/05/transparency-and-accountability-dont-hurt-security-theyre-crucial-to-it/275662/"
            >
              Transparency and Accountability
            </a>
            {`

> `}
            <a
              target="_blank"
              href="https://mg.co.za/article/2017-08-03-idc-moves-to-transparency-by-publishing-a-list-of-businesses-it-lends-to"
            >
              IDC moves to transparency
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.fastcompany.com/3036794/why-a-transparent-culture-is-good-for-business"
            >
              Why a Transparent Culture is Good for Business
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.hindustantimes.com/analysis/changes-in-budget-are-a-move-towards-transparency/story-2hcHihjYaWD7TtIVrE2rJN.html"
            >
              Changes in Budget are a Move for Transparency
            </a>
            {`

> `}
            <a
              target="_blank"
              href="https://thestute.com/2016/01/29/letter-to-the-editor-move-towards-transparency/"
            >
              Move Towards Transparency
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://web.archive.org/web/20181231173528/http://www.charityscience.com/blog/what-does-it-take-to-be-a-truly-transparent-organization"
            >
              To Be A Truly Transparent Org
            </a>
            {`
> `}
            <a target="_blank" href="https://web.archive.org/web/20190522134529/http://declineofscarcity.com/?p=2023">
              Can We Really Expect Privacy Controls in a Transparent Society
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.thehindu.com/opinion/lead/To-be-truly-transparent/article15425781.ece"
            >
              To Be Truly Transparent
            </a>
            {`
> `}
            <a target="_blank" href="http://www.hrpub.org/download/20140105/UJM3-12101630.pdf">
              The Demand and Need For Transparency and Disclosure in Corporate Governance
            </a>
            {`
> `}
            <a
              target="_blank"
              href={
                'https://books.google.com/books?id=oNiK0ROYmbIC&pg=PA221&lpg=PA221&dq=could+we+ever+be+truly+transparent&source=bl&ots=01J8qASZ9Q&sig=mK5NSrtrTkCT8wQ7CsU9tLODdp4&hl=en&sa=X&ved=0ahUKEwiZjbja5vrWAhWLNSYKHW6FDvcQ6AEITzAL#v=onepage&q=could%20we%20ever%20be%20truly%20transparent&f=false'
              }
            >
              David Brin's The Transparent Society
            </a>
            {`
> `}
            <a
              target="_blank"
              href="https://www.schneier.com/essays/archives/2008/03/the_myth_of_the_tran.html"
            >
              Schneier on Brain's Transparent Society
            </a>
            {`
> `}
            <a target="_blank" href="https://www.wired.com/2008/03/brin-rebuttal/">
              Brin Rebuts Schneier
            </a>
            {`
> `}
            <a target="_blank" href="https://www.igi-global.com/book/uberveillance-social-implications-microchip-implants/76728">
              Uberveillance
            </a>
            {`


Technical
> `}
            <a
              target="_blank"
              href="http://www.languageinconflict.org/the-world-through-language/presenting-speech-and-thought.html"
            >
              Presenting Speech &amp; Thought
            </a>
            {`
`}
            <div
              className="srclink"
              style={{
                textDecoration: 'underline',
                color: 'white',
                fontSize: '1.2em',
                marginTop: '15px',
                marginBottom: '0',
              }}
            >
              Inspiration
            </div>
            {`
> `}
            <a target="_blank" href="https://www.wired.com/2008/03/brin-rebuttal/">
              Facebook's Mind-Reading Keyboard
            </a>
            {`
> Coffee & Cigarettes (Jim Jarmusch)  |  dialogue-driven film, short stories
> Perfect Sense (David Mackenzie)  |  human adaptibility to a mass infliction
> Black Mirror  |  sci-fi / alt reality
> Clerks  |  dialogue-driven film
> In Your Eyes  |  mental connection
> Master of None: "New York, I Love You"  |  vignettes of people's lives
> The Host | sharing a body and thoughts
`}
          </pre>
        </div>
        <div className="text">
          <h4>Resources, Research, References, and Inspiration</h4>
        </div>
      </blockquote>
    </>
  );
}
