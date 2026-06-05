const STORAGE_KEY = "regents-ready-progress-v1";

const units = [
  {
    id: "11.1",
    title: "Colonial Foundations",
    years: "1607-1763",
    theme: "Contact, regional development, labor systems, and self-government",
    image: "assets/supplied-unit-11-1.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "European colonization reshaped North America through cultural contact, conflict, trade, regional economies, labor systems, and early traditions of representative government.",
    essentialQuestion: "How did colonial experiences create both democratic traditions and deep conflicts in North America?",
    mustKnow: [
      "Geography helped create different colonial regions: New England towns, Middle Colony commerce, and Southern plantation agriculture.",
      "Colonial labor systems included indentured servitude, enslaved African labor, and family labor, with slavery becoming central in the South.",
      "Self-government developed through town meetings, colonial assemblies, and traditions of rights for English subjects.",
      "Native nations adapted, resisted, traded, and negotiated as European settlement expanded."
    ],
    skills: ["Context", "Regional comparison", "Cause and effect", "Source purpose"],
    timeline: [
      ["1607", "Jamestown is founded in Virginia."],
      ["1619", "Virginia House of Burgesses meets."],
      ["1620", "Mayflower Compact is signed."],
      ["1730s-1740s", "Great Awakening encourages religious and social change."]
    ],
    sourcePair: [
      {
        title: "House of Burgesses",
        type: "Political development",
        origin: "Virginia, 1619",
        text: "An elected assembly met in Jamestown to make local laws while still recognizing the authority of the colonial governor and England.",
        lens: "Use this to show an early colonial tradition of representative government, but notice that political participation was limited."
      },
      {
        title: "Regional Economies",
        type: "Economic map stimulus",
        origin: "Colonial North America",
        text: "New England merchants depended on shipping and small farms. Southern colonies relied more heavily on plantation crops and enslaved labor.",
        lens: "A Regents question may ask how geography shaped economic and social systems in different regions."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Colonial Resistance",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Navigation Acts",
            text: "British trade laws required many colonial goods to move through English ports and on English ships."
          },
          {
            label: "Document 2",
            title: "Colonial Smuggling",
            text: "Merchants sometimes avoided trade rules to protect profits and local economic independence."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain the cause-and-effect relationship between British mercantilist policies and colonial resistance."
      },
      set2: {
        title: "SEQ Set 2: Sourcing Colonial Protest",
        relationship: "Purpose",
        docs: [
          {
            label: "Document 1",
            title: "A Colonial Petition",
            text: "Colonists argued that taxes should not be imposed without the consent of their own representatives."
          },
          {
            label: "Document 2",
            title: "A British Official's Report",
            text: "A royal official described colonial assemblies as difficult to control during moments of imperial crisis."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how purpose affects one document's use as evidence about colonial political ideas."
      }
    },
    civic: {
      issue: "Consent of the Governed",
      context: "Colonists developed ideas about representation while living under imperial authority. These ideas later shaped American constitutional government.",
      docs: [
        ["Mayflower Compact", "Settlers agreed to form a civil body politic and make laws for the common good.", "How does this document show consent as a civic principle?"],
        ["House of Burgesses", "Elected representatives helped make local laws in Virginia.", "What limitation should a historian remember about who could participate?"],
        ["Zenger Trial", "A jury decision strengthened the idea that criticism of government could be protected.", "How did this issue connect to press freedom?"],
        ["Albany Plan", "Franklin proposed intercolonial cooperation for defense and diplomacy.", "What problem did the plan attempt to address?"],
        ["Stamp Act Congress", "Colonial delegates objected to taxation without direct colonial representation.", "How did groups organize to challenge imperial policy?"],
        ["Town Meetings", "Local voters debated taxes, roads, schools, and other public issues.", "How did local practice prepare colonists for later self-government?"]
      ],
      task: [
        "Describe the historical circumstances surrounding colonial arguments over representation.",
        "Explain efforts by colonists to address the issue of consent.",
        "Discuss how successful these efforts were in shaping later U.S. government."
      ]
    },
    mc: [
      {
        stimulus: "A chart compares colonial regions: New England has rocky soil and shipping; the South has long growing seasons and plantation crops.",
        question: "Which conclusion is best supported by the chart?",
        choices: ["Geography influenced regional economies.", "All colonies developed identical labor systems.", "British trade policy ended regional differences.", "The colonies had no contact with Europe."],
        answer: 0,
        skill: "Geographic context",
        explanation: "Physical geography helped shape different colonial economies and labor needs."
      },
      {
        stimulus: "A colonial assembly votes on local taxes while a royal governor can still veto laws.",
        question: "This situation best illustrates which colonial pattern?",
        choices: ["Complete colonial independence", "Limited self-government under imperial authority", "Direct democracy for all residents", "The end of British influence"],
        answer: 1,
        skill: "Government",
        explanation: "Colonists practiced some representative government, but Britain still held imperial authority."
      },
      {
        stimulus: "A minister during the Great Awakening tells listeners that individual faith matters more than social rank.",
        question: "One effect of the Great Awakening was that it",
        choices: ["ended religious diversity", "encouraged challenges to traditional authority", "created the first national bank", "settled conflicts with Native nations"],
        answer: 1,
        skill: "Cause and effect",
        explanation: "The Great Awakening encouraged ordinary people to question established religious authority."
      }
    ]
  },
  {
    id: "11.2",
    title: "American Revolution",
    years: "1754-1789",
    theme: "Imperial crisis, independence, republican ideals, and the first government",
    image: "assets/supplied-unit-11-2.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "The American Revolution grew from conflicts over taxation, representation, rights, and imperial control. Independence created a republic, but the Articles of Confederation exposed weaknesses that led to a new Constitution.",
    essentialQuestion: "How did revolutionary ideas reshape government, rights, and national identity?",
    mustKnow: [
      "The French and Indian War increased British debt and led to new taxes and tighter imperial control.",
      "Revolutionary arguments drew on natural rights, consent, republicanism, and colonial experiences with self-government.",
      "The Articles of Confederation created a weak central government that struggled with taxation, trade, and rebellion.",
      "The Revolution inspired debates over liberty, slavery, women's roles, loyalism, and the meaning of equality."
    ],
    skills: ["Causation", "Ideology", "Turning point", "Historical context"],
    timeline: [
      ["1763", "Proclamation Line attempts to limit western settlement."],
      ["1776", "Declaration of Independence is adopted."],
      ["1781", "Articles of Confederation take effect."],
      ["1786-1787", "Shays' Rebellion exposes weaknesses of the Articles."]
    ],
    sourcePair: [
      {
        title: "Common Sense",
        type: "Pamphlet",
        origin: "Thomas Paine, 1776",
        text: "Paine argued that monarchy was unreasonable and that independence could create a new political future.",
        lens: "Purpose matters: Paine was trying to persuade ordinary colonists to support independence."
      },
      {
        title: "Articles of Confederation",
        type: "Government structure",
        origin: "1781",
        text: "Congress could declare war and conduct diplomacy, but it could not directly tax citizens or regulate interstate commerce.",
        lens: "Use this to explain why many leaders later argued for a stronger national government."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Imperial Crisis",
        relationship: "Turning point",
        docs: [
          {
            label: "Document 1",
            title: "Proclamation of 1763",
            text: "Britain limited settlement west of the Appalachian Mountains after the French and Indian War."
          },
          {
            label: "Document 2",
            title: "Declaration of Independence",
            text: "The colonies declared that governments derive power from the consent of the governed."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain how the movement from imperial regulation to independence represented a turning point."
      },
      set2: {
        title: "SEQ Set 2: Reliability and Audience",
        relationship: "Audience",
        docs: [
          {
            label: "Document 1",
            title: "Common Sense",
            text: "A pamphlet used direct language to convince colonists that monarchy was dangerous and independence was necessary."
          },
          {
            label: "Document 2",
            title: "Loyalist Statement",
            text: "A Loyalist warned that independence would bring disorder and economic ruin."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how audience affects one document's reliability as evidence about revolutionary attitudes."
      }
    },
    civic: {
      issue: "Natural Rights and Revolution",
      context: "The Revolution turned ideas about natural rights and consent into arguments for independence and new forms of government.",
      docs: [
        ["Declaration of Independence", "The document says governments are created to secure rights.", "Which civic idea is central to the Declaration?"],
        ["Common Sense", "Paine urged colonists to reject monarchy.", "How did pamphlets help mobilize public opinion?"],
        ["State Constitutions", "Many states wrote bills of rights and republican governments.", "How did states put revolutionary ideas into law?"],
        ["Articles of Confederation", "Fear of tyranny led to a weak central government.", "What problem did this create?"],
        ["Shays' Rebellion", "An uprising raised fears that the national government could not maintain order.", "How did this event influence calls for reform?"],
        ["Northwest Ordinance", "Congress organized western settlement and banned slavery in the Northwest Territory.", "How did this law connect expansion and civic ideals?"]
      ],
      task: [
        "Describe the historical circumstances surrounding revolutionary claims about rights.",
        "Explain efforts by individuals and governments to create republican government.",
        "Discuss the success and limits of those efforts."
      ]
    },
    mc: [
      {
        stimulus: "After the French and Indian War, Britain increased taxes and enforcement in the colonies.",
        question: "Which statement best explains why these policies created conflict?",
        choices: ["Colonists believed their rights as English subjects were being violated.", "Colonists wanted Parliament to tax them more directly.", "Britain gave colonists full control of trade.", "France controlled all colonial assemblies."],
        answer: 0,
        skill: "Historical context",
        explanation: "Many colonists argued that taxation without colonial consent violated their rights."
      },
      {
        stimulus: "The Articles of Confederation gave Congress no direct power to tax and no executive branch.",
        question: "Which concern most directly led to the Constitutional Convention?",
        choices: ["The national government was too powerful.", "The national government could not solve major economic and security problems.", "State governments no longer existed.", "The Declaration of Independence had been repealed."],
        answer: 1,
        skill: "Cause and effect",
        explanation: "Weaknesses under the Articles led many leaders to call for a stronger federal system."
      },
      {
        stimulus: "The Declaration says that people may alter or abolish a government that destroys their rights.",
        question: "This idea is most closely associated with",
        choices: ["divine right monarchy", "natural rights theory", "mercantilism", "judicial review"],
        answer: 1,
        skill: "Political ideas",
        explanation: "Natural rights theory argues that governments exist to protect rights and depend on consent."
      }
    ]
  },
  {
    id: "11.3",
    title: "Constitutional Foundations",
    years: "1787-1825",
    theme: "Constitutional structure, rights, federalism, and early precedents",
    image: "assets/supplied-unit-11-3.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "The Constitution created a stronger national government while limiting power through federalism, separation of powers, checks and balances, and later the Bill of Rights.",
    essentialQuestion: "How did the Constitution balance power, liberty, and competing interests?",
    mustKnow: [
      "The Great Compromise and Three-Fifths Compromise resolved conflicts over representation but exposed deep tensions.",
      "Federalists and Anti-Federalists debated national power, rights, and republican government.",
      "The Bill of Rights protected individual liberties and helped secure ratification.",
      "Early presidents and Supreme Court decisions established precedents for federal power."
    ],
    skills: ["Compromise", "Constitutional principles", "Precedent", "Comparison"],
    timeline: [
      ["1787", "Constitutional Convention meets in Philadelphia."],
      ["1791", "Bill of Rights is ratified."],
      ["1803", "Marbury v. Madison establishes judicial review."],
      ["1819", "McCulloch v. Maryland strengthens implied powers."]
    ],
    sourcePair: [
      {
        title: "Federalist Argument",
        type: "Political essay",
        origin: "Ratification debate",
        text: "Supporters argued that an extended republic and separated powers could control factions and protect liberty.",
        lens: "A Regents item may ask how Federalists defended a stronger national government."
      },
      {
        title: "Bill of Rights",
        type: "Constitutional amendment",
        origin: "1791",
        text: "The first ten amendments protected liberties such as speech, religion, due process, and protections for the accused.",
        lens: "Use the amendments as evidence that Anti-Federalist concerns shaped the final constitutional system."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Federal Power",
        relationship: "Similarity and difference",
        docs: [
          {
            label: "Document 1",
            title: "Articles of Confederation",
            text: "Congress could not directly tax citizens or regulate commerce among the states."
          },
          {
            label: "Document 2",
            title: "U.S. Constitution",
            text: "Congress was granted the power to tax, regulate interstate commerce, and create laws necessary and proper."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain a similarity or difference between the two governments."
      },
      set2: {
        title: "SEQ Set 2: Federalist Purpose",
        relationship: "Purpose",
        docs: [
          {
            label: "Document 1",
            title: "Federalist Essay",
            text: "The author argued that checks and balances would prevent any one branch from gaining too much power."
          },
          {
            label: "Document 2",
            title: "Anti-Federalist Concern",
            text: "The writer feared that the new national government might threaten local control and individual liberty."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how purpose affects one document's usefulness as evidence about ratification debates."
      }
    },
    civic: {
      issue: "Federalism and Individual Rights",
      context: "The Constitution divided power between levels and branches of government while adding protections for individual liberties.",
      docs: [
        ["Great Compromise", "Congress was divided into a House by population and a Senate with equal state representation.", "What conflict did this compromise address?"],
        ["Three-Fifths Compromise", "Enslaved people were counted for representation without being granted rights.", "How does this reveal a limitation of founding ideals?"],
        ["Federalist Papers", "Supporters explained how checks and balances would restrain power.", "How did essays influence ratification?"],
        ["Bill of Rights", "Amendments protected speech, religion, due process, and other liberties.", "Why did these amendments matter to Anti-Federalists?"],
        ["Marbury v. Madison", "The Supreme Court asserted judicial review.", "How did this decision affect the balance of power?"],
        ["McCulloch v. Maryland", "The Court upheld implied powers and national supremacy.", "How did this decision affect federalism?"]
      ],
      task: [
        "Describe the historical circumstances surrounding debates over federal power and rights.",
        "Explain efforts to limit and organize government power.",
        "Discuss the extent to which the Constitution succeeded in balancing liberty and authority."
      ]
    },
    mc: [
      {
        stimulus: "A diagram shows power divided among legislative, executive, and judicial branches, with each branch able to limit the others.",
        question: "Which constitutional principle is shown?",
        choices: ["Checks and balances", "Popular sovereignty only", "Mercantilism", "Nullification"],
        answer: 0,
        skill: "Constitutional principle",
        explanation: "Checks and balances allow each branch to restrain the others."
      },
      {
        stimulus: "Anti-Federalists demanded amendments protecting freedom of speech, religion, and due process.",
        question: "Their demand led most directly to",
        choices: ["the Bill of Rights", "the Monroe Doctrine", "the Emancipation Proclamation", "the Interstate Commerce Act"],
        answer: 0,
        skill: "Cause and effect",
        explanation: "The Bill of Rights was added to protect individual liberties and ease ratification concerns."
      },
      {
        stimulus: "In Marbury v. Madison, the Supreme Court declared part of a federal law unconstitutional.",
        question: "The decision established the principle of",
        choices: ["judicial review", "popular sovereignty in territories", "collective bargaining", "containment"],
        answer: 0,
        skill: "Precedent",
        explanation: "Judicial review gives courts the power to strike down unconstitutional laws."
      }
    ]
  },
  {
    id: "11.4",
    title: "Expansion, Nationalism, and Sectionalism",
    years: "1800-1865",
    theme: "Westward expansion, reform, market growth, and sectional conflict",
    image: "assets/supplied-unit-11-4.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "The United States expanded westward, grew economically, and debated democracy, reform, slavery, Native removal, and the balance of power between regions.",
    essentialQuestion: "How did expansion strengthen the nation while intensifying sectional conflict?",
    mustKnow: [
      "The Louisiana Purchase, transportation revolution, and market economy increased national growth.",
      "Manifest Destiny justified expansion but brought conflict with Native nations, Mexico, and sectional opponents.",
      "Reform movements addressed abolition, women's rights, education, prisons, and temperance.",
      "Compromises over slavery attempted to balance free and slave states but failed to resolve sectional tension."
    ],
    skills: ["Expansion", "Reform movements", "Sectionalism", "Document bias"],
    timeline: [
      ["1803", "Louisiana Purchase doubles U.S. territory."],
      ["1820", "Missouri Compromise attempts to balance slavery's expansion."],
      ["1830", "Indian Removal Act leads to forced migration."],
      ["1848", "Seneca Falls Convention calls for women's rights."]
    ],
    sourcePair: [
      {
        title: "Manifest Destiny Image",
        type: "Visual stimulus",
        origin: "19th-century expansion",
        text: "A symbolic image presents western settlement as progress while pushing Native peoples and older ways of life aside.",
        lens: "Ask what point of view the image promotes and what perspectives it leaves out."
      },
      {
        title: "Seneca Falls Declaration",
        type: "Reform document",
        origin: "1848",
        text: "Women's rights activists adapted revolutionary language to argue that women should receive equal civic and legal rights.",
        lens: "Use this to connect reform movements to founding ideals of equality and consent."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Expansion and Sectionalism",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Louisiana Purchase Map",
            text: "A map shows U.S. territory extending west of the Mississippi River after 1803."
          },
          {
            label: "Document 2",
            title: "Missouri Compromise",
            text: "Congress attempted to maintain a balance between slave and free states."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain how expansion contributed to sectional conflict."
      },
      set2: {
        title: "SEQ Set 2: Point of View in Expansion",
        relationship: "Point of view",
        docs: [
          {
            label: "Document 1",
            title: "Manifest Destiny Editorial",
            text: "A newspaper writer described western expansion as a mission that would spread liberty and progress."
          },
          {
            label: "Document 2",
            title: "Native Nation Petition",
            text: "Native leaders objected that removal violated treaties and threatened their communities."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how point of view affects one document's reliability as evidence about expansion."
      }
    },
    civic: {
      issue: "Expansion and Rights",
      context: "Westward expansion raised constitutional and civic questions about Native sovereignty, slavery, federal power, and equality.",
      docs: [
        ["Louisiana Purchase", "Jefferson used presidential power to purchase a large territory.", "What constitutional question did the purchase raise?"],
        ["Indian Removal Act", "Federal policy forced many Native peoples from their homelands.", "How did this policy affect Native sovereignty?"],
        ["Worcester v. Georgia", "The Supreme Court recognized limits on state power over Cherokee lands.", "Why was enforcement important?"],
        ["Missouri Compromise", "Congress drew a line to limit slavery's expansion in part of the Louisiana Purchase.", "What civic issue did this compromise attempt to manage?"],
        ["Seneca Falls", "Reformers demanded legal and political rights for women.", "How did activists use founding ideals?"],
        ["Mexican Cession", "New western land reignited debate over slavery in the territories.", "How did expansion intensify sectional conflict?"]
      ],
      task: [
        "Describe the historical circumstances surrounding expansion and rights.",
        "Explain efforts by individuals, groups, and government to address expansion-related conflicts.",
        "Discuss the success and limits of those efforts."
      ]
    },
    mc: [
      {
        stimulus: "A map shows new U.S. land acquired through the Louisiana Purchase and later the Mexican Cession.",
        question: "Which issue became more intense as a result of these acquisitions?",
        choices: ["Whether slavery would expand into western territories", "Whether the colonies should declare independence", "Whether the United States should join NATO", "Whether Prohibition should be repealed"],
        answer: 0,
        skill: "Causation",
        explanation: "New territories forced Congress to debate the expansion of slavery."
      },
      {
        stimulus: "A reform declaration states that women and men should be treated as equal citizens.",
        question: "This document is most closely connected to which movement?",
        choices: ["Women's rights", "Imperialism", "Containment", "Suburbanization"],
        answer: 0,
        skill: "Reform",
        explanation: "The Seneca Falls movement demanded expanded rights for women."
      },
      {
        stimulus: "A painting shows settlers, railroads, and telegraph wires moving west while Native peoples are pushed away.",
        question: "Which concept does the image most likely promote?",
        choices: ["Manifest Destiny", "Isolationism", "Sharecropping", "Neutrality"],
        answer: 0,
        skill: "Point of view",
        explanation: "The image presents westward expansion as national progress, a core idea of Manifest Destiny."
      }
    ]
  },
  {
    id: "11.5",
    title: "Civil War and Reconstruction",
    years: "1850-1877",
    theme: "Slavery, war, emancipation, constitutional change, and Reconstruction",
    image: "assets/supplied-unit-11-5.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "Sectional conflict over slavery led to Civil War. Reconstruction transformed the Constitution but faced violent resistance and political compromise.",
    essentialQuestion: "How did the Civil War and Reconstruction redefine citizenship and federal power?",
    mustKnow: [
      "The Compromise of 1850, Kansas-Nebraska Act, Dred Scott, and election of 1860 increased sectional conflict.",
      "Lincoln's wartime goals moved from preserving the Union toward emancipation and a new birth of freedom.",
      "The 13th, 14th, and 15th Amendments abolished slavery, defined citizenship, and protected voting rights for Black men.",
      "Reconstruction faced Black Codes, sharecropping, violence, and waning northern commitment."
    ],
    skills: ["Turning point", "Constitutional change", "Continuity and change", "Evidence"],
    timeline: [
      ["1857", "Dred Scott decision denies citizenship to enslaved people."],
      ["1861-1865", "Civil War is fought."],
      ["1863", "Emancipation Proclamation takes effect."],
      ["1865-1870", "13th, 14th, and 15th Amendments are ratified."]
    ],
    sourcePair: [
      {
        title: "Emancipation Proclamation",
        type: "Presidential action",
        origin: "1863",
        text: "Lincoln declared enslaved people in areas under Confederate control to be free as a wartime measure.",
        lens: "Use context carefully: the order changed the purpose of the war but did not immediately free all enslaved people."
      },
      {
        title: "14th Amendment",
        type: "Constitutional amendment",
        origin: "1868",
        text: "All persons born or naturalized in the United States are citizens and states may not deny equal protection of the laws.",
        lens: "This amendment becomes a major source for later civil rights arguments."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: From War to Citizenship",
        relationship: "Turning point",
        docs: [
          {
            label: "Document 1",
            title: "Emancipation Proclamation",
            text: "A wartime order declared freedom for enslaved people in Confederate-controlled areas."
          },
          {
            label: "Document 2",
            title: "14th Amendment",
            text: "The Constitution defined national citizenship and required equal protection."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain how these documents together show a turning point in American citizenship."
      },
      set2: {
        title: "SEQ Set 2: Bias During Reconstruction",
        relationship: "Bias",
        docs: [
          {
            label: "Document 1",
            title: "Freedmen's Bureau Report",
            text: "An official described efforts to provide education, labor contracts, and legal support to freedpeople."
          },
          {
            label: "Document 2",
            title: "White Southern Newspaper",
            text: "An editorial criticized federal Reconstruction as outside interference in state affairs."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how bias affects one document's use as evidence about Reconstruction."
      }
    },
    civic: {
      issue: "Citizenship and Equal Protection",
      context: "Reconstruction amendments attempted to transform freedom into enforceable citizenship rights after the Civil War.",
      docs: [
        ["Dred Scott", "The Court ruled that Black people were not citizens under the Constitution.", "How did this decision intensify conflict?"],
        ["Emancipation Proclamation", "The federal government linked the war effort to emancipation.", "What changed about the war's purpose?"],
        ["13th Amendment", "Slavery was abolished except as punishment for crime.", "How did this amendment change labor and law?"],
        ["14th Amendment", "Citizenship and equal protection were placed in the Constitution.", "Why was this amendment a major civic turning point?"],
        ["15th Amendment", "Voting rights could not be denied because of race, color, or previous servitude.", "What protection did this amendment attempt to create?"],
        ["Black Codes", "Southern laws limited the freedom and labor choices of freedpeople.", "How did resistance weaken Reconstruction's goals?"]
      ],
      task: [
        "Describe the historical circumstances surrounding citizenship after the Civil War.",
        "Explain efforts to protect rights during Reconstruction.",
        "Discuss the extent to which these efforts succeeded or failed."
      ]
    },
    mc: [
      {
        stimulus: "A timeline shows Dred Scott, the election of 1860, secession, and the Civil War.",
        question: "Which issue links these events?",
        choices: ["The conflict over slavery and federal power", "The creation of the United Nations", "The debate over Prohibition", "The growth of television"],
        answer: 0,
        skill: "Causation",
        explanation: "Each event was connected to the sectional conflict over slavery and federal authority."
      },
      {
        stimulus: "The 14th Amendment says states may not deny equal protection of the laws.",
        question: "This amendment later became important because it",
        choices: ["supported civil rights claims against state discrimination", "created the first national bank", "ended the power of the Supreme Court", "required U.S. entry into World War I"],
        answer: 0,
        skill: "Constitutional change",
        explanation: "The equal protection clause became central to later civil rights cases."
      },
      {
        stimulus: "Sharecroppers rented land and paid landowners with a portion of their crops.",
        question: "Which statement best describes sharecropping after Reconstruction?",
        choices: ["It often trapped freedpeople in debt and poverty.", "It gave most freedpeople full land ownership.", "It eliminated agricultural work in the South.", "It ended racial discrimination immediately."],
        answer: 0,
        skill: "Continuity and change",
        explanation: "Sharecropping often created cycles of debt that limited freedom and mobility."
      }
    ]
  },
  {
    id: "11.6",
    title: "Industrialization, Immigration, and Reform",
    years: "1865-1920",
    theme: "Big business, labor, urbanization, immigration, Populism, and Progressivism",
    image: "assets/supplied-unit-11-6.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "Rapid industrial growth created wealth, innovation, immigration, urban expansion, labor conflict, and reform movements that expanded government's role in the economy.",
    essentialQuestion: "How did industrialization transform American life and create demands for reform?",
    mustKnow: [
      "Railroads, steel, oil, and finance helped create national markets and powerful corporations.",
      "Immigrants and migrants reshaped cities, labor, culture, and politics.",
      "Labor unions fought for wages, hours, safety, and collective bargaining, often facing resistance.",
      "Populists and Progressives pushed reforms such as regulation, direct democracy, conservation, and consumer protection."
    ],
    skills: ["Economic systems", "Labor conflict", "Urbanization", "Reform evaluation"],
    timeline: [
      ["1869", "Transcontinental Railroad is completed."],
      ["1882", "Chinese Exclusion Act restricts immigration."],
      ["1894", "Pullman Strike reveals labor conflict."],
      ["1906", "Meat Inspection Act and Pure Food and Drug Act expand regulation."]
    ],
    sourcePair: [
      {
        title: "Political Cartoon on Trusts",
        type: "Political cartoon",
        origin: "Progressive Era",
        text: "A cartoon shows oversized corporations looming over small consumers and elected officials.",
        lens: "A likely question asks how cartoons criticize the power of monopolies and trusts."
      },
      {
        title: "Factory Investigation",
        type: "Reform report",
        origin: "Early 1900s",
        text: "Investigators described long hours, unsafe conditions, child labor, and weak enforcement of workplace rules.",
        lens: "Use this to connect muckraking and investigations to Progressive reform laws."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Industrial Growth and Reform",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Factory Photograph",
            text: "A photograph shows young workers in a crowded industrial workplace."
          },
          {
            label: "Document 2",
            title: "Progressive Reform Law",
            text: "A state law limited working hours and strengthened workplace inspection."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain the cause-and-effect relationship between industrial conditions and Progressive reform."
      },
      set2: {
        title: "SEQ Set 2: Purpose of Muckraking",
        relationship: "Purpose",
        docs: [
          {
            label: "Document 1",
            title: "Muckraker Excerpt",
            text: "A journalist exposed unsafe food production and called for public action."
          },
          {
            label: "Document 2",
            title: "Business Owner Statement",
            text: "A factory owner argued that regulation would harm efficiency and profits."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how purpose affects one document's use as evidence about industrial reform."
      }
    },
    civic: {
      issue: "Government Regulation of the Economy",
      context: "Industrialization raised civic questions about whether government should regulate corporations, protect workers, and safeguard consumers.",
      docs: [
        ["Interstate Commerce Act", "Congress attempted to regulate railroad rates.", "What economic problem did this law target?"],
        ["Sherman Antitrust Act", "The federal government claimed power to restrict monopolies.", "Why was trust regulation difficult at first?"],
        ["Triangle Shirtwaist Fire", "A deadly workplace disaster exposed unsafe factory conditions.", "How did tragedy influence reform?"],
        ["Meat Inspection Act", "Federal inspection increased after public concern about food safety.", "How did consumer protection expand federal power?"],
        ["Clayton Antitrust Act", "Labor unions gained stronger legal protection from being treated as monopolies.", "How did this address worker rights?"],
        ["16th and 17th Amendments", "Income tax and direct election of senators changed political power.", "How did Progressive reforms make government more responsive?"]
      ],
      task: [
        "Describe the historical circumstances surrounding industrial reform.",
        "Explain efforts to regulate business and protect workers or consumers.",
        "Discuss the extent to which those reforms changed government responsibility."
      ]
    },
    mc: [
      {
        stimulus: "A cartoon shows a huge trust controlling prices while small businesses struggle.",
        question: "Which Progressive goal is most directly reflected?",
        choices: ["Regulating monopolies", "Expanding slavery", "Avoiding all immigration", "Creating NATO"],
        answer: 0,
        skill: "Reform goal",
        explanation: "Progressives often pushed government action to limit monopoly power."
      },
      {
        stimulus: "Immigrants arrive at Ellis Island, then many settle in crowded urban neighborhoods near factories.",
        question: "Which development is most closely connected to the stimulus?",
        choices: ["Growth of urban political machines", "End of all labor unions", "Decline of industrial cities", "Creation of the Monroe Doctrine"],
        answer: 0,
        skill: "Urbanization",
        explanation: "Political machines often gained power by providing services to immigrants in growing cities."
      },
      {
        stimulus: "A strike demands an eight-hour day, better pay, and safer working conditions.",
        question: "The workers' demands show the main purpose of",
        choices: ["labor unions", "isolationist leagues", "settlement houses only", "temperance groups"],
        answer: 0,
        skill: "Labor",
        explanation: "Labor unions organized workers to improve wages, hours, and working conditions."
      }
    ]
  },
  {
    id: "11.7",
    title: "Prosperity and Depression",
    years: "1920-1939",
    theme: "Cultural change, economic crisis, and the New Deal",
    image: "assets/supplied-unit-11-7.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "The 1920s brought consumer culture and social conflict. The Great Depression produced mass hardship and the New Deal expanded the federal government's responsibility for economic security.",
    essentialQuestion: "How did the Great Depression change expectations of the federal government?",
    mustKnow: [
      "The 1920s included consumerism, Harlem Renaissance, nativism, Prohibition, and conflicts over modern values.",
      "The stock market crash exposed deeper problems such as overproduction, weak banks, speculation, and unequal wealth.",
      "The New Deal used relief, recovery, and reform to address unemployment, banking, agriculture, labor, and social welfare.",
      "Debates over the New Deal focused on federal power, deficit spending, business regulation, and individual responsibility."
    ],
    skills: ["Economic cause", "Cultural conflict", "Policy evaluation", "Continuity and change"],
    timeline: [
      ["1920", "19th Amendment expands women's suffrage."],
      ["1929", "Stock market crash begins economic collapse."],
      ["1933", "First New Deal launches relief and recovery programs."],
      ["1935", "Social Security Act creates old-age pensions and unemployment insurance."]
    ],
    sourcePair: [
      {
        title: "Harlem Renaissance",
        type: "Cultural stimulus",
        origin: "1920s",
        text: "Black artists, writers, and musicians expressed pride, creativity, and criticism of racial inequality.",
        lens: "Connect cultural expression to migration, urban life, and debates over American identity."
      },
      {
        title: "New Deal Poster",
        type: "Government communication",
        origin: "1930s",
        text: "A public poster encourages participation in a federal jobs or recovery program.",
        lens: "Purpose matters: the government wanted to build confidence and support for New Deal action."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Depression and Federal Action",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Breadline Photograph",
            text: "Unemployed Americans wait in a long line for food during the early 1930s."
          },
          {
            label: "Document 2",
            title: "New Deal Jobs Program",
            text: "A federal program hires workers to build roads, parks, bridges, and schools."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain the cause-and-effect relationship between the Great Depression and New Deal programs."
      },
      set2: {
        title: "SEQ Set 2: New Deal Point of View",
        relationship: "Point of view",
        docs: [
          {
            label: "Document 1",
            title: "Roosevelt Fireside Chat",
            text: "The president explained federal banking action and asked listeners to restore confidence."
          },
          {
            label: "Document 2",
            title: "Business Critic",
            text: "A critic argued that New Deal regulation gave the federal government too much power."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how point of view affects one document's usefulness as evidence about the New Deal."
      }
    },
    civic: {
      issue: "Federal Responsibility for Economic Security",
      context: "The Depression challenged older ideas about limited government and led to new federal protections for workers, banks, farmers, and the elderly.",
      docs: [
        ["Stock Market Crash", "Speculation and panic contributed to the collapse of stock prices.", "Why did the crash reveal broader economic weakness?"],
        ["Bank Runs", "Depositors rushed to withdraw savings from unstable banks.", "How did banking failures affect public confidence?"],
        ["CCC and WPA", "Federal work programs hired unemployed Americans.", "How did relief programs address immediate needs?"],
        ["Social Security Act", "The federal government created pensions and unemployment support.", "How did this law redefine federal responsibility?"],
        ["Schechter Poultry", "The Supreme Court limited parts of the New Deal.", "What constitutional issue did the case raise?"],
        ["Wagner Act", "Workers gained legal protections for union organizing.", "How did the law change labor relations?"]
      ],
      task: [
        "Describe the historical circumstances surrounding the Great Depression.",
        "Explain efforts by government to address economic insecurity.",
        "Discuss the impact and limits of New Deal reforms."
      ]
    },
    mc: [
      {
        stimulus: "A photograph shows a long breadline in a city during the early 1930s.",
        question: "Which federal response was designed to address the problem shown?",
        choices: ["New Deal relief programs", "The Open Door Policy", "The Kansas-Nebraska Act", "The Truman Doctrine"],
        answer: 0,
        skill: "Policy response",
        explanation: "New Deal relief programs addressed unemployment and poverty during the Depression."
      },
      {
        stimulus: "A chart shows more radios, cars, and installment purchases during the 1920s.",
        question: "The chart best reflects the growth of",
        choices: ["consumer culture", "Reconstruction", "mercantilism", "containment"],
        answer: 0,
        skill: "Cultural change",
        explanation: "The 1920s saw mass production, advertising, credit, and consumer goods."
      },
      {
        stimulus: "The Social Security Act created pensions for older Americans and unemployment insurance.",
        question: "This law is significant because it",
        choices: ["expanded the federal role in economic security", "ended all federal taxation", "required immediate entry into World War II", "weakened all labor unions"],
        answer: 0,
        skill: "Continuity and change",
        explanation: "Social Security created a lasting federal responsibility for social welfare."
      }
    ]
  },
  {
    id: "11.8",
    title: "World War II",
    years: "1935-1945",
    theme: "Global conflict, home front mobilization, and civil liberties",
    image: "assets/supplied-unit-11-8.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "World War II transformed U.S. foreign policy, industry, gender roles, race relations, technology, and debates over civil liberties.",
    essentialQuestion: "How did World War II reshape American society and the United States' role in the world?",
    mustKnow: [
      "The United States moved from neutrality toward involvement through cash-and-carry, lend-lease, and response to Pearl Harbor.",
      "The home front mobilized industry, labor, women, and minorities while rationing and propaganda shaped public life.",
      "Japanese American incarceration showed the tension between national security and civil liberties.",
      "The war ended with Allied victory, the Holocaust's revelations, atomic weapons, and new global responsibilities."
    ],
    skills: ["Foreign policy shift", "Home front", "Civil liberties", "Technology impact"],
    timeline: [
      ["1939", "War begins in Europe."],
      ["1941", "Pearl Harbor leads the United States to enter World War II."],
      ["1942", "Executive Order 9066 authorizes Japanese American incarceration."],
      ["1945", "War ends in Europe and the Pacific."]
    ],
    sourcePair: [
      {
        title: "War Production Poster",
        type: "Propaganda image",
        origin: "U.S. home front",
        text: "A poster encourages workers, including women, to support victory through industrial production.",
        lens: "Purpose and audience matter: posters aimed to motivate public action and unity."
      },
      {
        title: "Executive Order 9066",
        type: "Presidential order",
        origin: "1942",
        text: "The order allowed military authorities to exclude people from designated areas during wartime.",
        lens: "Use this for civil liberties analysis, especially the balance between security claims and constitutional rights."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Mobilization",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Pearl Harbor Address",
            text: "The president asked Congress for war after the attack on Pearl Harbor."
          },
          {
            label: "Document 2",
            title: "War Production Poster",
            text: "A poster urges Americans to build, conserve, and work for victory."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain how U.S. entry into World War II affected the home front."
      },
      set2: {
        title: "SEQ Set 2: Civil Liberties",
        relationship: "Reliability",
        docs: [
          {
            label: "Document 1",
            title: "Government Relocation Notice",
            text: "A notice ordered Japanese Americans on the West Coast to report for removal."
          },
          {
            label: "Document 2",
            title: "Japanese American Testimony",
            text: "A citizen described losing home, business, and freedom despite no individual charge."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how audience or purpose affects one document's reliability as evidence about wartime incarceration."
      }
    },
    civic: {
      issue: "National Security and Civil Liberties",
      context: "Wartime fears led to policies that restricted the liberties of Japanese Americans and raised enduring constitutional questions.",
      docs: [
        ["Pearl Harbor", "The attack intensified fear of espionage and sabotage.", "How did wartime fear shape policy?"],
        ["Executive Order 9066", "Military leaders were authorized to create exclusion zones.", "What power did the order give the military?"],
        ["Relocation Notices", "Japanese Americans were required to leave homes and report to assembly centers.", "How did the policy affect daily life?"],
        ["Korematsu v. United States", "The Supreme Court upheld wartime exclusion.", "What constitutional question did the case raise?"],
        ["442nd Regimental Combat Team", "Japanese American soldiers served with distinction in Europe.", "How does this complicate claims of disloyalty?"],
        ["Civil Liberties Act of 1988", "Congress apologized and provided reparations to surviving internees.", "How did the government later address the injustice?"]
      ],
      task: [
        "Describe the historical circumstances surrounding Japanese American incarceration.",
        "Explain government actions and later efforts to address the issue.",
        "Discuss the extent to which those efforts protected or restored civil liberties."
      ]
    },
    mc: [
      {
        stimulus: "A poster shows women working in factories and says that production supports victory.",
        question: "Which home front change is most directly shown?",
        choices: ["Women entered industrial jobs in larger numbers.", "The United States ended wartime production.", "The frontier reopened for settlement.", "The 13th Amendment was ratified."],
        answer: 0,
        skill: "Home front",
        explanation: "Wartime mobilization brought many women into industrial work."
      },
      {
        stimulus: "A government order authorized military exclusion zones on the West Coast in 1942.",
        question: "The order led most directly to",
        choices: ["Japanese American incarceration", "the New Deal", "the Spanish-American War", "the Louisiana Purchase"],
        answer: 0,
        skill: "Civil liberties",
        explanation: "Executive Order 9066 led to the forced removal and incarceration of Japanese Americans."
      },
      {
        stimulus: "Before Pearl Harbor, Congress passed neutrality laws; later, lend-lease supplied Allied nations.",
        question: "This sequence shows that U.S. policy",
        choices: ["shifted gradually from neutrality toward support for the Allies", "immediately joined the League of Nations", "rejected all trade with Europe after 1939", "ended military preparation"],
        answer: 0,
        skill: "Foreign policy",
        explanation: "The United States moved from neutrality toward greater involvement before entering the war."
      }
    ]
  },
  {
    id: "11.9",
    title: "Cold War",
    years: "1945-1990",
    theme: "Containment, superpower rivalry, decolonization, and dissent",
    image: "assets/supplied-unit-11-9.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "After World War II, the United States entered a long global rivalry with the Soviet Union that shaped diplomacy, wars, nuclear policy, domestic politics, and social movements.",
    essentialQuestion: "How did containment shape U.S. actions abroad and debates at home?",
    mustKnow: [
      "Containment guided policies such as the Truman Doctrine, Marshall Plan, NATO, and interventions in Korea and Vietnam.",
      "The Cold War included nuclear arms race, space race, espionage, propaganda, and crises such as Berlin and Cuba.",
      "Anti-communism affected domestic politics through loyalty investigations and McCarthyism.",
      "Vietnam and other conflicts sparked protest and debates over presidential power, credibility, and foreign intervention."
    ],
    skills: ["Foreign policy", "Ideological conflict", "Domestic impact", "Debate"],
    timeline: [
      ["1947", "Truman Doctrine announces containment support."],
      ["1949", "NATO is formed."],
      ["1950-1953", "Korean War is fought."],
      ["1964-1973", "Vietnam War escalates and sparks protest."]
    ],
    sourcePair: [
      {
        title: "Truman Doctrine",
        type: "Speech",
        origin: "1947",
        text: "The president argued that the United States should support free peoples resisting outside pressure or armed minorities.",
        lens: "Use this to identify containment and the global role the United States claimed after World War II."
      },
      {
        title: "Vietnam Protest Poster",
        type: "Political image",
        origin: "1960s",
        text: "A poster criticizes U.S. military involvement and calls for withdrawal from Vietnam.",
        lens: "A sourcing question may ask how audience and purpose shape evidence about opposition to war."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Containment Abroad",
        relationship: "Similarity and difference",
        docs: [
          {
            label: "Document 1",
            title: "Marshall Plan",
            text: "The United States provided economic aid to help rebuild Western Europe."
          },
          {
            label: "Document 2",
            title: "Korean War Map",
            text: "A map shows U.S. and UN forces fighting to stop communist expansion in Korea."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain a similarity or difference in how these actions supported containment."
      },
      set2: {
        title: "SEQ Set 2: Vietnam War Purpose",
        relationship: "Purpose",
        docs: [
          {
            label: "Document 1",
            title: "Government Statement",
            text: "Officials argued that fighting in Vietnam was necessary to resist communist expansion."
          },
          {
            label: "Document 2",
            title: "Antiwar Testimony",
            text: "A veteran told Congress that the war was damaging U.S. democracy and moral authority."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how purpose affects one document's usefulness as evidence about the Vietnam War."
      }
    },
    civic: {
      issue: "Presidential Power and Foreign Policy",
      context: "Cold War conflicts expanded executive power and produced debates over war powers, civil liberties, and democratic accountability.",
      docs: [
        ["Truman Doctrine", "The president asked for aid to nations resisting communism.", "How did containment expand U.S. commitments?"],
        ["NATO", "The United States joined a peacetime military alliance.", "Why was this a shift from earlier foreign policy?"],
        ["McCarthy Hearings", "Accusations of communist influence created fear and damaged reputations.", "How did anti-communism affect civil liberties?"],
        ["Gulf of Tonkin Resolution", "Congress gave the president broad authority in Vietnam.", "What war powers issue did this raise?"],
        ["Antiwar Movement", "Students, veterans, and civil rights activists challenged the war.", "How did citizens attempt to influence policy?"],
        ["War Powers Act", "Congress attempted to limit future presidential military action.", "How successful was this effort to restore balance?"]
      ],
      task: [
        "Describe the historical circumstances surrounding Cold War presidential power.",
        "Explain efforts to support or limit executive action.",
        "Discuss the impact of those efforts on U.S. democracy and foreign policy."
      ]
    },
    mc: [
      {
        stimulus: "The Truman Doctrine promised support for nations resisting communist pressure.",
        question: "This policy is an example of",
        choices: ["containment", "appeasement", "manifest destiny", "popular sovereignty in territories"],
        answer: 0,
        skill: "Foreign policy",
        explanation: "Containment aimed to prevent the spread of communism."
      },
      {
        stimulus: "A Senate hearing features accusations that government officials are secretly communist.",
        question: "The stimulus is most closely associated with",
        choices: ["McCarthyism", "Reconstruction", "Progressive conservation", "the Harlem Renaissance"],
        answer: 0,
        skill: "Domestic impact",
        explanation: "McCarthyism involved aggressive accusations and investigations of alleged communists."
      },
      {
        stimulus: "After the Gulf of Tonkin Resolution, U.S. military involvement in Vietnam increased sharply.",
        question: "Which constitutional issue did this development raise?",
        choices: ["The balance of war powers between Congress and the president", "The right of states to coin money", "The abolition of slavery", "The direct election of senators"],
        answer: 0,
        skill: "Constitutional issue",
        explanation: "Vietnam raised questions about presidential military power and congressional oversight."
      }
    ]
  },
  {
    id: "11.10",
    title: "Domestic Change",
    years: "1945-present",
    theme: "Civil rights, social movements, migration, federal programs, and political change",
    image: "assets/supplied-unit-11-10.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "Postwar America experienced suburbanization, civil rights activism, social movements, federal anti-poverty programs, conservative responses, and debates over equality and government power.",
    essentialQuestion: "How did citizens and government respond to demands for equality and opportunity?",
    mustKnow: [
      "The civil rights movement used legal challenges, direct action, civil disobedience, and federal legislation.",
      "Brown v. Board, Civil Rights Act, Voting Rights Act, and later cases expanded or debated equal protection.",
      "Women's rights, Latino rights, Native rights, LGBTQ rights, disability rights, and environmentalism reshaped civic life.",
      "The Great Society, suburbanization, Sun Belt growth, and conservative politics changed domestic policy debates."
    ],
    skills: ["Civil rights", "Social movements", "Federal policy", "Evidence synthesis"],
    timeline: [
      ["1954", "Brown v. Board of Education rejects school segregation."],
      ["1964", "Civil Rights Act bans many forms of discrimination."],
      ["1965", "Voting Rights Act protects ballot access."],
      ["1972", "Title IX expands protections in education."]
    ],
    sourcePair: [
      {
        title: "Brown v. Board",
        type: "Supreme Court decision",
        origin: "1954",
        text: "The Court held that separate public schools were inherently unequal under the 14th Amendment.",
        lens: "Connect equal protection to federal action against state-sponsored segregation."
      },
      {
        title: "March on Washington",
        type: "Photograph",
        origin: "1963",
        text: "A mass demonstration called for jobs, freedom, voting rights, and civil rights legislation.",
        lens: "Use the image as evidence of collective civic action and public pressure on government."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Civil Rights Strategy",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Brown v. Board",
            text: "The Supreme Court rejected school segregation under the equal protection clause."
          },
          {
            label: "Document 2",
            title: "Civil Rights Act",
            text: "Congress prohibited discrimination in public accommodations and employment."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain how legal action and protest helped lead to federal civil rights legislation."
      },
      set2: {
        title: "SEQ Set 2: Audience in Movement Speeches",
        relationship: "Audience",
        docs: [
          {
            label: "Document 1",
            title: "Civil Rights Speech",
            text: "A movement leader urged the nation to fulfill the promise of equal citizenship."
          },
          {
            label: "Document 2",
            title: "Segregationist Statement",
            text: "A state official argued that federal civil rights action violated states' rights."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how audience affects one document's use as evidence about civil rights debates."
      }
    },
    civic: {
      issue: "Equal Protection and Civil Rights",
      context: "Civil rights activists used courts, protest, media, and legislation to challenge discrimination and expand equal protection.",
      docs: [
        ["Brown v. Board", "The Court ruled segregated schools unconstitutional.", "How did the decision use the 14th Amendment?"],
        ["Montgomery Bus Boycott", "A community protest challenged segregated public transportation.", "How did direct action pressure government?"],
        ["Civil Rights Act", "Congress banned discrimination in public accommodations and employment.", "What problem did this law address?"],
        ["Voting Rights Act", "Federal power targeted literacy tests and barriers to voting.", "How did the act protect political participation?"],
        ["Title IX", "Federal law prohibited sex discrimination in education programs receiving federal funds.", "How did equality arguments expand beyond race?"],
        ["Americans with Disabilities Act", "The law required accessibility and banned discrimination against people with disabilities.", "How did later movements build on civil rights strategies?"]
      ],
      task: [
        "Describe the historical circumstances surrounding the civil rights movement.",
        "Explain efforts by individuals, groups, and government to address inequality.",
        "Discuss the success and limits of these efforts."
      ]
    },
    mc: [
      {
        stimulus: "The Supreme Court states that separate public schools are inherently unequal.",
        question: "Which case is described?",
        choices: ["Brown v. Board of Education", "Dred Scott v. Sandford", "Marbury v. Madison", "Korematsu v. United States"],
        answer: 0,
        skill: "Court cases",
        explanation: "Brown v. Board rejected school segregation under the 14th Amendment."
      },
      {
        stimulus: "A photograph shows thousands gathered in Washington, D.C., demanding jobs and freedom.",
        question: "Which conclusion is best supported?",
        choices: ["Mass protest was used to pressure the federal government.", "The civil rights movement avoided public demonstrations.", "The New Deal ended all racial inequality.", "States had already guaranteed equal voting rights everywhere."],
        answer: 0,
        skill: "Civic action",
        explanation: "The March on Washington showed mass civic action in support of civil rights."
      },
      {
        stimulus: "The Voting Rights Act authorized federal oversight where states used discriminatory voting barriers.",
        question: "The law was mainly intended to protect",
        choices: ["political participation", "corporate monopolies", "imperial expansion", "neutrality in Europe"],
        answer: 0,
        skill: "Civil rights",
        explanation: "The Voting Rights Act protected access to the ballot."
      }
    ]
  },
  {
    id: "11.11",
    title: "Contemporary United States",
    years: "1990-present",
    theme: "Globalization, technology, terrorism, immigration, economy, and civic debate",
    image: "assets/supplied-unit-11-11.jpg",
    imageCredit: "Image: teacher-provided visual from the supplied unit image packet.",
    overview: "Since 1990, the United States has faced globalization, technological change, terrorism, immigration debates, environmental issues, polarization, and questions about rights in a connected world.",
    essentialQuestion: "How has the United States responded to new global, technological, and civic challenges?",
    mustKnow: [
      "Globalization expanded trade, migration, outsourcing, international organizations, and economic interdependence.",
      "The internet and digital technology changed communication, work, politics, privacy, and education.",
      "The September 11 attacks led to the war on terror, the Patriot Act, homeland security, and debates over civil liberties.",
      "Contemporary debates include immigration, climate, health care, voting rights, economic inequality, and the role of the United States in the world."
    ],
    skills: ["Globalization", "Civil liberties", "Contemporary policy", "Argument"],
    timeline: [
      ["1994", "NAFTA takes effect."],
      ["2001", "September 11 attacks transform national security policy."],
      ["2008", "Financial crisis leads to federal intervention."],
      ["2010s-2020s", "Digital platforms reshape politics, work, and civic life."]
    ],
    sourcePair: [
      {
        title: "NAFTA Signing",
        type: "Policy photograph",
        origin: "1990s",
        text: "Leaders supported a trade agreement intended to increase economic connections among the United States, Canada, and Mexico.",
        lens: "Ask what different groups might say about costs and benefits of globalization."
      },
      {
        title: "Patriot Act Debate",
        type: "Policy debate",
        origin: "After 2001",
        text: "Supporters emphasized security and intelligence sharing, while critics warned about privacy and civil liberties.",
        lens: "Use this as a civic literacy issue about national security and individual rights."
      }
    ],
    seqSets: {
      set1: {
        title: "SEQ Set 1: Globalization",
        relationship: "Cause and effect",
        docs: [
          {
            label: "Document 1",
            title: "Trade Agreement Chart",
            text: "A chart shows increased trade among North American countries after the 1990s."
          },
          {
            label: "Document 2",
            title: "Factory Closure Article",
            text: "A community reports job losses after manufacturing shifts to another country."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then explain how globalization produced both benefits and costs."
      },
      set2: {
        title: "SEQ Set 2: Security and Privacy",
        relationship: "Point of view",
        docs: [
          {
            label: "Document 1",
            title: "National Security Statement",
            text: "Officials argue that expanded surveillance tools help prevent future attacks."
          },
          {
            label: "Document 2",
            title: "Civil Liberties Group Statement",
            text: "A rights group argues that broad surveillance can threaten privacy and due process."
          }
        ],
        prompt: "Describe the historical context surrounding both documents. Then analyze how point of view affects one document's use as evidence about post-9/11 policy."
      }
    },
    civic: {
      issue: "Security, Privacy, and Civil Liberties",
      context: "After September 11, the United States expanded national security powers while citizens debated privacy, due process, and discrimination.",
      docs: [
        ["September 11 Attacks", "Terrorist attacks killed thousands and created urgent security concerns.", "How did the attacks change public policy priorities?"],
        ["Patriot Act", "The law expanded tools for investigation and intelligence sharing.", "What civil liberties concerns did critics raise?"],
        ["Homeland Security", "A new department coordinated security against terrorism.", "How did government organization change?"],
        ["Airport Security", "Screening and surveillance increased for travelers.", "How did everyday life change after 9/11?"],
        ["Privacy Debate", "Digital data made it easier for government and companies to collect information.", "Why is technology part of the civic issue?"],
        ["Court Challenges", "Cases questioned detention, surveillance, and due process.", "How did courts participate in the debate?"]
      ],
      task: [
        "Describe the historical circumstances surrounding post-9/11 security policy.",
        "Explain efforts by government and citizens to address terrorism and protect rights.",
        "Discuss the extent to which these efforts balanced security and civil liberties."
      ]
    },
    mc: [
      {
        stimulus: "A graph shows U.S. imports and exports increasing after the 1990s while some manufacturing employment declines.",
        question: "Which concept best fits the graph?",
        choices: ["Globalization", "Mercantilism in the colonies", "Reconstruction amendments", "Neutrality before World War I"],
        answer: 0,
        skill: "Contemporary economy",
        explanation: "Globalization increased economic interdependence and affected jobs and trade."
      },
      {
        stimulus: "After 9/11, Congress passed a law expanding surveillance and information sharing.",
        question: "Which debate did this law intensify?",
        choices: ["Security versus civil liberties", "Free silver versus gold standard", "Slave states versus free states", "Isolationism during the 1790s"],
        answer: 0,
        skill: "Civic issue",
        explanation: "Post-9/11 policy raised questions about balancing security and individual rights."
      },
      {
        stimulus: "Digital platforms allow citizens to organize protests quickly but also spread misinformation rapidly.",
        question: "The stimulus best shows that new technology",
        choices: ["creates both civic opportunities and civic challenges", "has no effect on public debate", "ended all forms of political participation", "only affected colonial merchants"],
        answer: 0,
        skill: "Technology impact",
        explanation: "Digital technology can expand civic action while creating new problems for information and trust."
      }
    ]
  }
];

const unitStudyEnhancements = {
  "11.1": {
    mustKnow: [
      ["Regional geography shaped colonial economies.", "Students should connect New England's rocky soil and ports to fishing, shipbuilding, trade, and town life; the Middle Colonies to grain, commerce, and diversity; and the South to plantation crops, slavery, and a more spread-out settlement pattern."],
      ["Self-government was real but limited.", "Town meetings, the Mayflower Compact, and colonial assemblies built traditions of consent and representation, but voting and officeholding were generally restricted by gender, race, property, religion, and social status."],
      ["Slavery developed over time into a race-based labor system.", "Early labor included indentured servants and family labor, but plantation agriculture increased demand for enslaved African labor, especially in the Southern colonies and Caribbean trade networks."],
      ["Native nations were active historical actors.", "Native peoples traded, negotiated, fought, formed alliances, and adapted to European colonization. Regents questions often ask students to avoid treating Native peoples as passive victims of expansion."]
    ],
    timeline: [
      ["1607", "Jamestown is founded; English colonization begins permanently in Virginia."],
      ["1619", "House of Burgesses meets; representative government develops in Virginia."],
      ["1619", "First recorded Africans arrive in Virginia; labor systems begin changing."],
      ["1620", "Mayflower Compact creates an agreement for self-government."],
      ["1630s", "Puritan migration strengthens New England town and church communities."],
      ["1676", "Bacon's Rebellion exposes conflict over land, class, and frontier policy."],
      ["1730s-1740s", "Great Awakening encourages individual religious choice and challenges authority."],
      ["1754", "Albany Plan of Union proposes intercolonial cooperation before the French and Indian War."]
    ],
    connection: ["American Revolution", "Colonial assemblies and arguments over representation connect directly to later protests against taxation without consent."]
  },
  "11.2": {
    mustKnow: [
      ["The French and Indian War changed the British-colonial relationship.", "Britain's debt and new frontier responsibilities led to taxes, trade enforcement, and the Proclamation of 1763, which many colonists saw as threats to rights and self-government."],
      ["Revolutionary ideology used natural rights and consent.", "The Declaration of Independence drew from Enlightenment ideas that government exists to protect rights and depends on the consent of the governed."],
      ["The Revolution did not create equality for everyone.", "Independence expanded republican ideas, but slavery continued, women did not gain equal political rights, and Native nations faced pressure from the new United States."],
      ["The Articles of Confederation were intentionally weak.", "Fear of tyranny led to a national government with limited powers, but problems with taxation, trade, debt, and Shays' Rebellion convinced many leaders to revise the system."]
    ],
    timeline: [
      ["1754-1763", "French and Indian War increases British debt and expands British territory."],
      ["1763", "Proclamation Line limits western settlement."],
      ["1765", "Stamp Act sparks colonial protest over taxation without representation."],
      ["1770", "Boston Massacre increases tension between soldiers and colonists."],
      ["1773", "Boston Tea Party protests the Tea Act."],
      ["1776", "Declaration of Independence states natural rights and consent of the governed."],
      ["1781", "Articles of Confederation become the first national government."],
      ["1786-1787", "Shays' Rebellion reveals weaknesses in the Articles."]
    ],
    connection: ["Constitutional Foundations", "Weaknesses under the Articles connect directly to the Constitutional Convention and the creation of a stronger federal government."]
  },
  "11.3": {
    mustKnow: [
      ["The Constitution is built on compromise.", "Large and small states compromised over representation, while the Three-Fifths Compromise protected slaveholder political power and exposed the contradiction between liberty and slavery."],
      ["Federalism divides power.", "Students should know the difference between delegated, reserved, and concurrent powers and how conflicts over federalism continue throughout U.S. history."],
      ["Checks and balances limit power.", "The branches have separate powers, but each branch can check the others through vetoes, judicial review, impeachment, appointments, and control of funding."],
      ["The Bill of Rights answered Anti-Federalist concerns.", "The first ten amendments protect liberties and due process, showing that ratification debates changed the final constitutional system."]
    ],
    timeline: [
      ["1787", "Constitutional Convention meets in Philadelphia."],
      ["1787", "Great Compromise creates a bicameral Congress."],
      ["1787-1788", "Federalists and Anti-Federalists debate ratification."],
      ["1789", "Washington becomes president and sets executive precedents."],
      ["1791", "Bill of Rights is ratified."],
      ["1803", "Marbury v. Madison establishes judicial review."],
      ["1819", "McCulloch v. Maryland strengthens implied powers and national supremacy."],
      ["1824", "Gibbons v. Ogden strengthens federal power over interstate commerce."]
    ],
    connection: ["Civil Rights Movement", "The 14th Amendment and later equal protection cases connect back to constitutional principles of federalism and judicial review."]
  },
  "11.4": {
    mustKnow: [
      ["Expansion created opportunity and conflict.", "New land increased settlement, markets, and national pride, but also intensified conflict with Native nations, Mexico, and sectional opponents of slavery's expansion."],
      ["Manifest Destiny was a point of view.", "Regents stimuli often show expansion as progress; students should ask whose perspective is missing, especially Native, Mexican, and anti-slavery perspectives."],
      ["Reform movements used founding ideals.", "Abolitionists, women's rights activists, and other reformers used ideas of liberty, equality, and natural rights to challenge social and legal inequality."],
      ["Compromises over slavery delayed conflict but did not solve it.", "The Missouri Compromise, Compromise of 1850, and Kansas-Nebraska Act tried to manage sectional tension but repeatedly reopened the question of slavery in the territories."]
    ],
    timeline: [
      ["1803", "Louisiana Purchase doubles U.S. territory."],
      ["1819", "Adams-Onis Treaty gives Florida to the United States."],
      ["1820", "Missouri Compromise attempts to balance free and slave states."],
      ["1830", "Indian Removal Act authorizes forced removal."],
      ["1845", "Texas is annexed."],
      ["1846-1848", "Mexican-American War results in the Mexican Cession."],
      ["1848", "Seneca Falls Convention calls for women's rights."],
      ["1854", "Kansas-Nebraska Act uses popular sovereignty and increases sectional violence."]
    ],
    connection: ["Civil War and Reconstruction", "The expansion of slavery into western territories connects directly to secession, war, emancipation, and Reconstruction amendments."]
  },
  "11.5": {
    mustKnow: [
      ["Slavery was the central cause of sectional conflict.", "Economic, political, and constitutional disputes mattered, but they repeatedly centered on slavery, its expansion, and the power of slave and free states."],
      ["The Civil War transformed federal power.", "The Union victory confirmed that states could not leave the Union and strengthened the national government's authority."],
      ["Reconstruction amendments changed citizenship.", "The 13th abolished slavery, the 14th defined citizenship and equal protection, and the 15th protected voting rights for Black men."],
      ["Reconstruction had major limits.", "Black Codes, violence, sharecropping, court decisions, and the Compromise of 1877 limited the promise of equal citizenship."]
    ],
    timeline: [
      ["1850", "Compromise of 1850 includes a stronger Fugitive Slave Law."],
      ["1854", "Kansas-Nebraska Act leads to violence over slavery."],
      ["1857", "Dred Scott decision denies Black citizenship and limits congressional power over slavery."],
      ["1860", "Lincoln is elected; Southern states begin seceding."],
      ["1861-1865", "Civil War is fought."],
      ["1863", "Emancipation Proclamation changes the meaning of the war."],
      ["1865-1870", "13th, 14th, and 15th Amendments are ratified."],
      ["1877", "Compromise of 1877 ends federal Reconstruction."]
    ],
    connection: ["Domestic Change", "The 14th Amendment connects Reconstruction to Brown v. Board, civil rights legislation, and modern equal protection cases."]
  },
  "11.6": {
    mustKnow: [
      ["Industrialization created national markets.", "Railroads, steel, oil, electricity, and finance connected regions, lowered costs, and helped large corporations dominate the economy."],
      ["Immigration and urbanization changed society.", "Millions of immigrants and rural migrants moved into cities, creating cultural diversity, crowded housing, political machines, and demands for services."],
      ["Labor conflict was a response to industrial capitalism.", "Workers organized unions because of low wages, long hours, unsafe conditions, child labor, and weak bargaining power."],
      ["Progressives expanded government's role.", "Muckrakers, settlement houses, reformers, and voters pushed regulation of business, consumer protection, conservation, and democratic reforms."]
    ],
    timeline: [
      ["1869", "Transcontinental Railroad is completed."],
      ["1877", "Great Railroad Strike shows national labor conflict."],
      ["1882", "Chinese Exclusion Act restricts immigration."],
      ["1886", "Haymarket Affair damages public opinion of labor radicals."],
      ["1890", "Sherman Antitrust Act targets monopolies."],
      ["1894", "Pullman Strike shows conflict between labor, business, and federal power."],
      ["1906", "Meat Inspection Act and Pure Food and Drug Act pass."],
      ["1913-1920", "16th, 17th, 18th, and 19th Amendments reflect Progressive Era reform."]
    ],
    connection: ["New Deal", "Progressive regulation connects to the New Deal expansion of federal responsibility for workers, consumers, and the economy."]
  },
  "11.7": {
    mustKnow: [
      ["The 1920s mixed prosperity and tension.", "Consumer goods, credit, advertising, and cultural change grew, while nativism, Prohibition, racism, and religious conflict revealed deep divisions."],
      ["The Great Depression had multiple causes.", "Speculation, overproduction, unequal wealth, weak banks, credit problems, and global economic weakness all contributed to collapse."],
      ["The New Deal used relief, recovery, and reform.", "Programs gave direct help, tried to restart the economy, and changed banking, labor, agriculture, and social welfare."],
      ["The New Deal changed expectations of government.", "Many Americans began expecting the federal government to respond to unemployment, poverty, old age, and economic crisis."]
    ],
    timeline: [
      ["1920", "19th Amendment gives many women the right to vote."],
      ["1920s", "Harlem Renaissance expresses Black cultural pride and critique."],
      ["1925", "Scopes Trial shows conflict over modernism and tradition."],
      ["1929", "Stock market crash begins economic collapse."],
      ["1932", "Bonus Army protest shows desperation during the Depression."],
      ["1933", "First New Deal begins."],
      ["1935", "Social Security Act and Wagner Act expand federal responsibility."],
      ["1937", "Court-packing debate shows conflict over New Deal power."]
    ],
    connection: ["Contemporary United States", "New Deal federal intervention connects to later debates over government responses to recession, health care, unemployment, and inequality."]
  },
  "11.8": {
    mustKnow: [
      ["U.S. policy shifted from neutrality to war.", "Neutrality laws reflected isolationist pressure, but lend-lease, Atlantic Charter, and Pearl Harbor moved the United States into global war."],
      ["The home front was mobilized.", "Industry, rationing, propaganda, women workers, minority workers, and federal planning helped the United States produce for victory."],
      ["Civil liberties can be limited during wartime.", "Japanese American incarceration is a key example of national security claims overriding due process and equal protection."],
      ["World War II changed America's global role.", "The war led to the United Nations, occupation of Germany and Japan, atomic diplomacy, and the beginning of the Cold War."]
    ],
    timeline: [
      ["1939", "World War II begins in Europe."],
      ["1941", "Lend-Lease increases aid to Allied nations."],
      ["December 7, 1941", "Pearl Harbor attack brings the United States into the war."],
      ["1942", "Executive Order 9066 authorizes Japanese American incarceration."],
      ["1944", "D-Day begins liberation of Western Europe."],
      ["1945", "Germany surrenders."],
      ["1945", "Atomic bombs are used against Hiroshima and Nagasaki."],
      ["1945", "United Nations is founded."]
    ],
    connection: ["Cold War", "World War II's end connects directly to the Cold War through Soviet-American rivalry, atomic weapons, and competing visions for postwar Europe."]
  },
  "11.9": {
    mustKnow: [
      ["Containment shaped foreign policy.", "The United States used economic aid, alliances, military action, and diplomacy to stop the spread of communism."],
      ["The Cold War affected domestic life.", "Anti-communist fear led to loyalty programs, McCarthyism, civil liberties concerns, and pressure for conformity."],
      ["Vietnam created a crisis of trust.", "Escalation, the draft, media coverage, casualties, and unclear goals produced protest and questions about presidential power."],
      ["The Cold War had both conflict and cooperation.", "Arms race, space race, proxy wars, detente, arms control, and the fall of the Berlin Wall all belong in the same long rivalry."]
    ],
    timeline: [
      ["1947", "Truman Doctrine announces containment."],
      ["1948-1949", "Berlin Airlift resists Soviet pressure."],
      ["1949", "NATO is created."],
      ["1950-1953", "Korean War is fought."],
      ["1954", "Brown v. Board also occurs during Cold War competition over democracy."],
      ["1962", "Cuban Missile Crisis brings nuclear confrontation."],
      ["1964-1973", "Vietnam War escalates and generates protest."],
      ["1989", "Berlin Wall falls."]
    ],
    connection: ["Domestic Change", "Cold War competition connects to civil rights because U.S. leaders faced pressure to address segregation while claiming to defend democracy abroad."]
  },
  "11.10": {
    mustKnow: [
      ["Civil rights used multiple strategies.", "Court cases, boycotts, sit-ins, marches, civil disobedience, media coverage, and federal legislation all worked together."],
      ["The 14th and 15th Amendments became tools for change.", "Civil rights activists used equal protection and voting rights arguments created during Reconstruction."],
      ["Other movements built on civil rights strategies.", "Women's rights, Latino rights, Native rights, LGBTQ rights, disability rights, and environmental groups used legal action, protest, and lobbying."],
      ["Postwar domestic policy produced debate.", "The Great Society expanded federal programs, while later conservative movements questioned spending, regulation, and federal power."]
    ],
    timeline: [
      ["1947", "Truman Committee on Civil Rights calls for federal action."],
      ["1954", "Brown v. Board rejects school segregation."],
      ["1955-1956", "Montgomery Bus Boycott challenges segregation."],
      ["1963", "March on Washington calls for jobs and freedom."],
      ["1964", "Civil Rights Act bans discrimination in public accommodations and employment."],
      ["1965", "Voting Rights Act protects ballot access."],
      ["1972", "Title IX prohibits sex discrimination in education programs."],
      ["1990", "Americans with Disabilities Act expands civil rights protections."]
    ],
    connection: ["Civil War and Reconstruction", "Civil rights cases and laws connect back to Reconstruction amendments, especially the 14th Amendment's equal protection clause."]
  },
  "11.11": {
    mustKnow: [
      ["Globalization creates benefits and costs.", "Trade, migration, technology, and global supply chains can lower prices and connect economies, but can also contribute to job loss, wage pressure, and political conflict."],
      ["Technology reshapes civic life.", "The internet, social media, data collection, and digital communication affect work, learning, elections, protest, privacy, and misinformation."],
      ["Post-9/11 security raised civil liberties questions.", "The Patriot Act, surveillance, detention, airport security, and counterterrorism policies created debates over privacy, due process, discrimination, and safety."],
      ["Contemporary issues continue older constitutional debates.", "Immigration, voting rights, health care, climate, economic inequality, and federal power connect to earlier debates over rights, reform, and government responsibility."]
    ],
    timeline: [
      ["1994", "NAFTA takes effect and expands North American trade."],
      ["2001", "September 11 attacks transform national security policy."],
      ["2001", "Patriot Act expands investigative and surveillance powers."],
      ["2008", "Financial crisis leads to federal rescue and stimulus efforts."],
      ["2010", "Affordable Care Act expands federal role in health insurance."],
      ["2013", "Shelby County v. Holder changes Voting Rights Act enforcement."],
      ["2015", "Obergefell v. Hodges protects same-sex marriage nationwide."],
      ["2020s", "Digital platforms, public health, and voting access become major civic debates."]
    ],
    connection: ["New Deal and Civil Rights", "Contemporary debates over federal action connect to New Deal economic policy and civil rights-era arguments about equality and national power."]
  }
};

const courtCases = [
  { unitId: "11.3", caseName: "Marbury v. Madison", year: "1803", issue: "Judicial review", meaning: "The Supreme Court can declare laws unconstitutional.", regentsUse: "Use for checks and balances, separation of powers, and the power of the judicial branch." },
  { unitId: "11.3", caseName: "McCulloch v. Maryland", year: "1819", issue: "Federal power", meaning: "Congress has implied powers and states cannot tax legitimate federal institutions.", regentsUse: "Use for necessary and proper clause, supremacy clause, and federalism." },
  { unitId: "11.3", caseName: "Gibbons v. Ogden", year: "1824", issue: "Interstate commerce", meaning: "The federal government has broad power to regulate interstate commerce.", regentsUse: "Use for federal regulation of the economy and commerce clause." },
  { unitId: "11.4", caseName: "Worcester v. Georgia", year: "1832", issue: "Native sovereignty", meaning: "States could not impose laws on Cherokee territory, though enforcement failed.", regentsUse: "Use for Indian Removal, federalism, and the limits of Supreme Court enforcement." },
  { unitId: "11.5", caseName: "Dred Scott v. Sandford", year: "1857", issue: "Slavery and citizenship", meaning: "The Court denied Black citizenship and said Congress could not ban slavery in territories.", regentsUse: "Use for sectionalism, causes of the Civil War, and limits of founding ideals." },
  { unitId: "11.6", caseName: "Plessy v. Ferguson", year: "1896", issue: "Segregation", meaning: "The Court upheld 'separate but equal,' allowing legal segregation.", regentsUse: "Use for Jim Crow and why later civil rights activists challenged segregation." },
  { unitId: "11.6", caseName: "Northern Securities Co. v. United States", year: "1904", issue: "Trust regulation", meaning: "The Court allowed federal action against a railroad monopoly.", regentsUse: "Use for Progressive Era regulation and antitrust policy." },
  { unitId: "11.7", caseName: "Schenck v. United States", year: "1919", issue: "Free speech during war", meaning: "Speech can be limited when it creates a clear and present danger.", regentsUse: "Use for civil liberties, wartime dissent, and limits on First Amendment rights." },
  { unitId: "11.7", caseName: "Schechter Poultry Corp. v. United States", year: "1935", issue: "New Deal power", meaning: "The Court struck down part of the National Industrial Recovery Act.", regentsUse: "Use for New Deal constitutional conflict and limits on federal power." },
  { unitId: "11.7", caseName: "West Coast Hotel v. Parrish", year: "1937", issue: "Labor regulation", meaning: "The Court upheld a minimum wage law, signaling greater acceptance of regulation.", regentsUse: "Use for New Deal shift and government role in the economy." },
  { unitId: "11.8", caseName: "Korematsu v. United States", year: "1944", issue: "National security and civil liberties", meaning: "The Court upheld Japanese American exclusion during World War II.", regentsUse: "Use for wartime civil liberties and later government apology/reparations." },
  { unitId: "11.10", caseName: "Brown v. Board of Education", year: "1954", issue: "School segregation", meaning: "Separate public schools are inherently unequal.", regentsUse: "Use for equal protection, civil rights, and overturning Plessy in education." },
  { unitId: "11.10", caseName: "Mapp v. Ohio", year: "1961", issue: "Search and seizure", meaning: "Illegally obtained evidence cannot be used in state criminal trials.", regentsUse: "Use for due process and rights of the accused." },
  { unitId: "11.10", caseName: "Gideon v. Wainwright", year: "1963", issue: "Right to counsel", meaning: "States must provide lawyers for defendants who cannot afford them in serious criminal cases.", regentsUse: "Use for due process, 6th Amendment, and incorporation." },
  { unitId: "11.10", caseName: "Miranda v. Arizona", year: "1966", issue: "Rights of the accused", meaning: "Police must inform suspects of rights before custodial interrogation.", regentsUse: "Use for due process and protections against self-incrimination." },
  { unitId: "11.10", caseName: "Tinker v. Des Moines", year: "1969", issue: "Student speech", meaning: "Students have free speech rights at school unless speech substantially disrupts school.", regentsUse: "Use for First Amendment rights in schools." },
  { unitId: "11.10", caseName: "New York Times v. United States", year: "1971", issue: "Free press", meaning: "The government faced a high burden to stop publication of the Pentagon Papers.", regentsUse: "Use for press freedom, Vietnam War, and limits on prior restraint." },
  { unitId: "11.10", caseName: "Roe v. Wade", year: "1973", issue: "Privacy and abortion", meaning: "The Court recognized constitutional protection for abortion access; later overturned by Dobbs.", regentsUse: "Use for privacy rights and changing constitutional interpretation." },
  { unitId: "11.10", caseName: "United States v. Nixon", year: "1974", issue: "Executive privilege", meaning: "The president is not above the law and had to turn over Watergate tapes.", regentsUse: "Use for checks and balances and limits on presidential power." },
  { unitId: "11.10", caseName: "Regents of the University of California v. Bakke", year: "1978", issue: "Affirmative action", meaning: "Race could be considered in admissions, but strict quotas were unconstitutional.", regentsUse: "Use for equal protection debates after the civil rights movement." },
  { unitId: "11.11", caseName: "Bush v. Gore", year: "2000", issue: "Election process", meaning: "The Court stopped the Florida recount, effectively deciding the presidential election.", regentsUse: "Use for voting, federalism, and the role of courts in elections." },
  { unitId: "11.11", caseName: "Citizens United v. FEC", year: "2010", issue: "Campaign finance", meaning: "Political spending by corporations and unions is protected as speech.", regentsUse: "Use for free speech, elections, and money in politics." },
  { unitId: "11.11", caseName: "Shelby County v. Holder", year: "2013", issue: "Voting rights", meaning: "The Court limited the Voting Rights Act's preclearance system.", regentsUse: "Use for voting rights, federalism, and civil rights enforcement." },
  { unitId: "11.11", caseName: "Obergefell v. Hodges", year: "2015", issue: "Marriage equality", meaning: "Same-sex marriage is protected by the 14th Amendment.", regentsUse: "Use for equal protection, due process, and LGBTQ rights." },
  { unitId: "11.11", caseName: "Dobbs v. Jackson Women's Health Organization", year: "2022", issue: "Abortion and federalism", meaning: "The Court overturned Roe and returned abortion regulation largely to the states.", regentsUse: "Use for privacy, federalism, precedent, and changing interpretations of rights." }
];

const civicIssueGuide = {
  definition: "A civic issue is a problem or concern that affects society, government, citizens, rights, public policy, or the balance of power.",
  examples: [
    ["Voting rights", "This is civic because it affects citizen participation and government representation."],
    ["Segregation", "This is civic because it involves equal protection, rights, and government action."],
    ["Japanese American incarceration", "This is civic because it involves national security, due process, and civil liberties."],
    ["Industrial workplace safety", "This is civic when government, workers, and reformers debate regulation and public welfare."],
    ["Privacy after 9/11", "This is civic because it asks how government should balance security and individual rights."]
  ],
  nonExamples: [
    ["A famous person's favorite food", "This is not a civic issue unless it connects to public policy, rights, or society-wide concerns."],
    ["A private argument between two neighbors", "This is not civic unless it raises a larger legal, rights, or government issue."],
    ["A sports team's win-loss record", "This is not civic unless the issue involves public funding, discrimination, protest, or law."],
    ["A single student's homework grade", "This is not civic unless it connects to a broader education policy or rights issue."]
  ]
};

const unitVocabulary = {
  "11.1": [
    { term: "Mercantilism", meaning: "An economic system in which colonies existed to enrich the mother country through trade regulation and raw materials.", regentsUse: "Use when explaining why Britain controlled colonial trade and why colonists later resisted trade laws." },
    { term: "Representative Government", meaning: "A system in which elected representatives make laws for a community.", regentsUse: "Connect the House of Burgesses and colonial assemblies to later arguments over consent." },
    { term: "Indentured Servitude", meaning: "A labor system in which a person worked for a set number of years in exchange for passage, food, or shelter.", regentsUse: "Compare early labor systems with the later growth of racial slavery." },
    { term: "Triangular Trade", meaning: "A network of Atlantic trade connecting Europe, Africa, and the Americas.", regentsUse: "Use for slavery, colonial economics, and the growth of port cities." },
    { term: "Salutary Neglect", meaning: "A period when Britain loosely enforced many colonial rules.", regentsUse: "Explain why colonists expected local control before Britain tightened enforcement." },
    { term: "Town Meeting", meaning: "A local New England gathering where eligible residents debated and voted on community issues.", regentsUse: "Use as evidence of local self-government with limits on participation." },
    { term: "Great Awakening", meaning: "A religious revival that emphasized emotion, individual faith, and challenges to established authority.", regentsUse: "Connect to questioning traditional authority before the Revolution." },
    { term: "Cultural Contact", meaning: "Interaction among Native peoples, Europeans, and Africans that led to trade, conflict, adaptation, and change.", regentsUse: "Use to avoid one-sided explanations of colonization." }
  ],
  "11.2": [
    { term: "Natural Rights", meaning: "Rights such as life, liberty, and property that Enlightenment thinkers argued people possess by nature.", regentsUse: "Use for the Declaration of Independence and arguments against tyranny." },
    { term: "Consent of the Governed", meaning: "The idea that government power comes from the people being governed.", regentsUse: "Use for taxation without representation, independence, and republican government." },
    { term: "Boycott", meaning: "A refusal to buy goods or cooperate as a form of protest.", regentsUse: "Explain colonial resistance to British taxes and trade policies." },
    { term: "Republicanism", meaning: "A political idea that citizens should choose representatives and protect the public good.", regentsUse: "Connect revolutionary ideals to new state constitutions and the Constitution." },
    { term: "Articles of Confederation", meaning: "The first national government of the United States, with a weak central government.", regentsUse: "Use when explaining why the Constitutional Convention was called." },
    { term: "Shays' Rebellion", meaning: "An uprising by indebted farmers that exposed the weakness of the Articles.", regentsUse: "Use as evidence for calls to strengthen the national government." },
    { term: "Loyalist", meaning: "A colonist who remained loyal to Britain during the American Revolution.", regentsUse: "Use for point of view and the limits of revolutionary unity." },
    { term: "Republic", meaning: "A government in which citizens elect representatives rather than being ruled by a monarch.", regentsUse: "Use to explain the political goal of independence." }
  ],
  "11.3": [
    { term: "Federalism", meaning: "The division of power between national and state governments.", regentsUse: "Use for constitutional debates, reserved powers, and modern conflicts over authority." },
    { term: "Separation of Powers", meaning: "The division of government authority among legislative, executive, and judicial branches.", regentsUse: "Use when explaining how the Constitution limits power." },
    { term: "Checks and Balances", meaning: "A system in which each branch can limit the power of the others.", regentsUse: "Connect vetoes, judicial review, impeachment, and appointments." },
    { term: "Judicial Review", meaning: "The Supreme Court's power to declare laws or actions unconstitutional.", regentsUse: "Use for Marbury v. Madison and the power of the judiciary." },
    { term: "Implied Powers", meaning: "Powers not directly stated in the Constitution but reasonably suggested by expressed powers.", regentsUse: "Use for McCulloch v. Maryland and federal power." },
    { term: "Bill of Rights", meaning: "The first ten amendments protecting individual liberties and due process.", regentsUse: "Use for Anti-Federalist concerns and civil liberties questions." },
    { term: "Ratification", meaning: "Formal approval of the Constitution or an amendment.", regentsUse: "Use for debates between Federalists and Anti-Federalists." },
    { term: "Precedent", meaning: "An example or decision that guides later actions.", regentsUse: "Use for Washington's presidency and early Supreme Court cases." }
  ],
  "11.4": [
    { term: "Manifest Destiny", meaning: "The belief that the United States was destined to expand across North America.", regentsUse: "Use while also considering Native, Mexican, and anti-slavery perspectives." },
    { term: "Sectionalism", meaning: "Loyalty to a region over the nation as a whole.", regentsUse: "Use for conflicts between North, South, and West over slavery and economics." },
    { term: "Abolition", meaning: "The movement to end slavery.", regentsUse: "Connect reform movements to founding ideals and sectional conflict." },
    { term: "Popular Sovereignty", meaning: "The idea that settlers in a territory should vote on whether slavery would be allowed.", regentsUse: "Use for the Kansas-Nebraska Act and the failure of compromise." },
    { term: "Indian Removal", meaning: "Federal policy that forced Native peoples from their homelands to western territories.", regentsUse: "Use for civic issues involving land, sovereignty, and federal power." },
    { term: "Seneca Falls Convention", meaning: "An 1848 women's rights meeting that issued the Declaration of Sentiments.", regentsUse: "Use to connect reform to equality and natural rights." },
    { term: "Mexican Cession", meaning: "Territory gained by the United States after the Mexican-American War.", regentsUse: "Use for expansion and the renewed debate over slavery." },
    { term: "Compromise", meaning: "A political agreement meant to settle conflict.", regentsUse: "Use when explaining why slavery compromises delayed but did not solve sectional tension." }
  ],
  "11.5": [
    { term: "Secession", meaning: "The act of leaving the Union.", regentsUse: "Use for Southern states after Lincoln's election and the causes of the Civil War." },
    { term: "Emancipation", meaning: "The freeing of enslaved people.", regentsUse: "Use for the Emancipation Proclamation and the changing purpose of the Civil War." },
    { term: "Reconstruction", meaning: "The period after the Civil War when the nation attempted to rebuild and define freedom.", regentsUse: "Use for federal power, citizenship, and civil rights." },
    { term: "13th Amendment", meaning: "The amendment that abolished slavery.", regentsUse: "Use as evidence of constitutional change after the Civil War." },
    { term: "14th Amendment", meaning: "The amendment defining citizenship, due process, and equal protection.", regentsUse: "Use for civil rights cases from Reconstruction through today." },
    { term: "15th Amendment", meaning: "The amendment protecting voting rights for Black men.", regentsUse: "Use for voting rights and the limits of Reconstruction." },
    { term: "Black Codes", meaning: "Southern laws that restricted the rights and freedom of formerly enslaved people.", regentsUse: "Use to explain why federal Reconstruction became necessary." },
    { term: "Sharecropping", meaning: "A labor system in which farmers rented land and paid with a share of the crop.", regentsUse: "Use for economic limits on freedom after emancipation." }
  ],
  "11.6": [
    { term: "Industrialization", meaning: "The growth of machine production, factories, and large-scale business.", regentsUse: "Use for railroads, steel, oil, urban growth, and labor conflict." },
    { term: "Monopoly", meaning: "Control of an industry by one company or a small group of companies.", regentsUse: "Use for trusts, robber barons, and Progressive regulation." },
    { term: "Laissez-Faire", meaning: "The idea that government should interfere as little as possible in business.", regentsUse: "Use to explain why reformers demanded regulation." },
    { term: "Labor Union", meaning: "An organization of workers formed to improve wages, hours, and working conditions.", regentsUse: "Use for strikes, collective bargaining, and labor rights." },
    { term: "Urbanization", meaning: "The growth of cities.", regentsUse: "Use for immigration, tenements, political machines, and reform." },
    { term: "Political Machine", meaning: "An urban organization that controlled politics by trading services for votes.", regentsUse: "Use for city government, corruption, and immigrant communities." },
    { term: "Muckraker", meaning: "A journalist who exposed social, political, or business problems.", regentsUse: "Use for Progressive Era reform and source purpose." },
    { term: "Progressivism", meaning: "A reform movement that sought to address problems caused by industrialization and urbanization.", regentsUse: "Use for regulation, democracy reforms, conservation, and social welfare." }
  ],
  "11.7": [
    { term: "Consumerism", meaning: "A focus on buying goods, often supported by advertising, credit, and mass production.", regentsUse: "Use for the 1920s economy and cultural change." },
    { term: "Nativism", meaning: "Hostility toward immigrants based on fears about culture, religion, jobs, or politics.", regentsUse: "Use for immigration restrictions, the Red Scare, and social tensions." },
    { term: "Harlem Renaissance", meaning: "A flowering of Black art, literature, music, and political expression in the 1920s.", regentsUse: "Use for cultural change and African American identity." },
    { term: "Speculation", meaning: "Risky investment based on the hope of quick profit.", regentsUse: "Use as a cause of the stock market crash." },
    { term: "Overproduction", meaning: "Producing more goods than consumers can buy.", regentsUse: "Use as a cause of the Great Depression." },
    { term: "New Deal", meaning: "Franklin Roosevelt's programs to provide relief, recovery, and reform during the Great Depression.", regentsUse: "Use for expanded federal responsibility." },
    { term: "Social Security", meaning: "A federal program providing support for older Americans, unemployed workers, and some vulnerable groups.", regentsUse: "Use for long-term New Deal reform." },
    { term: "Deficit Spending", meaning: "Government spending more money than it collects in revenue.", regentsUse: "Use for debates over New Deal policy and government intervention." }
  ],
  "11.8": [
    { term: "Isolationism", meaning: "A policy of avoiding involvement in foreign conflicts.", regentsUse: "Use for U.S. neutrality before World War II." },
    { term: "Neutrality Acts", meaning: "Laws intended to keep the United States out of overseas wars.", regentsUse: "Use to explain the shift from neutrality to intervention." },
    { term: "Lend-Lease", meaning: "A program that sent supplies to Allied nations before U.S. entry into World War II.", regentsUse: "Use as evidence that neutrality was weakening." },
    { term: "Mobilization", meaning: "Preparing the economy and society for war.", regentsUse: "Use for factories, rationing, women workers, and propaganda." },
    { term: "Rationing", meaning: "Limiting the amount of scarce goods people could buy during wartime.", regentsUse: "Use for home front sacrifice and government control." },
    { term: "Executive Order 9066", meaning: "The order authorizing the forced removal and incarceration of Japanese Americans.", regentsUse: "Use for national security versus civil liberties." },
    { term: "Korematsu v. United States", meaning: "The Supreme Court case that upheld Japanese American exclusion during World War II.", regentsUse: "Use for wartime civil liberties and limits of judicial protection." },
    { term: "United Nations", meaning: "An international organization created after World War II to promote peace and cooperation.", regentsUse: "Use for America's expanded global role after the war." }
  ],
  "11.9": [
    { term: "Containment", meaning: "The policy of preventing the spread of communism.", regentsUse: "Use for the Truman Doctrine, NATO, Korea, and Vietnam." },
    { term: "Cold War", meaning: "A long political, military, and ideological rivalry between the United States and the Soviet Union.", regentsUse: "Use for foreign policy, domestic fear, and proxy wars." },
    { term: "NATO", meaning: "A military alliance formed by the United States and Western nations.", regentsUse: "Use for collective security and a shift from isolationism." },
    { term: "McCarthyism", meaning: "Aggressive accusations of communist influence, often without strong evidence.", regentsUse: "Use for civil liberties and fear during the Cold War." },
    { term: "Domino Theory", meaning: "The belief that if one country fell to communism, nearby countries might also fall.", regentsUse: "Use for Vietnam and containment." },
    { term: "Gulf of Tonkin Resolution", meaning: "A congressional resolution giving the president broad authority in Vietnam.", regentsUse: "Use for war powers and presidential authority." },
    { term: "Detente", meaning: "An easing of Cold War tensions.", regentsUse: "Use for arms control and diplomacy." },
    { term: "Proxy War", meaning: "A conflict in which major powers support opposing sides without directly fighting each other.", regentsUse: "Use for Korea, Vietnam, and global Cold War conflict." }
  ],
  "11.10": [
    { term: "Civil Disobedience", meaning: "Nonviolent refusal to obey unjust laws as a form of protest.", regentsUse: "Use for civil rights strategies and citizen action." },
    { term: "Equal Protection", meaning: "The constitutional principle that people must receive equal treatment under the law.", regentsUse: "Use for the 14th Amendment, Brown, and civil rights cases." },
    { term: "Integration", meaning: "The process of ending segregation and bringing groups together in public spaces.", regentsUse: "Use for schools, buses, and public accommodations." },
    { term: "Civil Rights Act of 1964", meaning: "A federal law banning many forms of discrimination.", regentsUse: "Use for government efforts to address inequality." },
    { term: "Voting Rights Act of 1965", meaning: "A federal law protecting voting access and targeting discriminatory barriers.", regentsUse: "Use for political participation and federal enforcement." },
    { term: "Great Society", meaning: "Lyndon Johnson's programs addressing poverty, health care, education, and civil rights.", regentsUse: "Use for expanded federal domestic policy." },
    { term: "Title IX", meaning: "A federal law prohibiting sex discrimination in education programs receiving federal funds.", regentsUse: "Use for women's rights and equality beyond race." },
    { term: "Affirmative Action", meaning: "Policies intended to address past discrimination and expand opportunity.", regentsUse: "Use for equal protection debates after the civil rights movement." }
  ],
  "11.11": [
    { term: "Globalization", meaning: "The growing connection of economies, cultures, and politics across national borders.", regentsUse: "Use for trade, migration, outsourcing, and economic interdependence." },
    { term: "NAFTA", meaning: "A trade agreement among the United States, Canada, and Mexico.", regentsUse: "Use for debates over trade benefits and job loss." },
    { term: "War on Terror", meaning: "U.S. military and security efforts after the September 11 attacks.", regentsUse: "Use for national security, foreign policy, and civil liberties." },
    { term: "Patriot Act", meaning: "A post-9/11 law expanding investigation and surveillance powers.", regentsUse: "Use for security versus privacy questions." },
    { term: "Digital Privacy", meaning: "The protection of personal information in electronic communication and data systems.", regentsUse: "Use for modern civil liberties and technology debates." },
    { term: "Polarization", meaning: "A growing division between political groups or viewpoints.", regentsUse: "Use for contemporary civic debate and elections." },
    { term: "Affordable Care Act", meaning: "A 2010 law expanding federal involvement in health insurance.", regentsUse: "Use for debates over federal power and social welfare." },
    { term: "Misinformation", meaning: "False or misleading information that spreads through media or digital platforms.", regentsUse: "Use for technology, civic participation, and public trust." }
  ]
};

const genericDistractors = [
  "It identifies a familiar topic from the period but does not answer the question asked.",
  "It confuses a cause of the development with one of its later effects.",
  "It overstates the source by claiming the development solved the issue permanently.",
  "It ignores the author's purpose, audience, or point of view in the stimulus.",
  "It uses outside information that may be true but is not supported by this stimulus.",
  "It treats a civic issue as a private problem with no connection to government or rights.",
  "It describes a later event but fails to explain the historical circumstances of the source.",
  "It reverses the relationship between federal power, state power, and citizen action.",
  "It summarizes one detail but does not connect the evidence to a larger historical development.",
  "It assumes all groups experienced the event in the same way, even though the source suggests conflict.",
  "It gives a broad opinion instead of using document evidence and outside knowledge together.",
  "It names a constitutional principle but applies it to the wrong historical problem."
];

function unitAssetKey(unit) {
  return unit.id.replace(".", "-");
}

function buildRegentsSources(unit, unitIndex) {
  const [firstSource, secondSource] = unit.sourcePair;
  const [firstYear, firstEvent] = unit.timeline[0];
  const [secondYear, secondEvent] = unit.timeline[1];
  const civicDocTitles = unit.civic.docs.slice(0, 3).map(([title]) => title).join(", ");
  const key = unitAssetKey(unit);

  return [
    {
      label: "Document 1",
      title: firstSource.title,
      type: firstSource.type,
      sourceLine: `Adapted from a ${firstSource.type.toLowerCase()} connected to ${unit.title}, ${unit.years}.`,
      image: unit.image,
      text: `${firstSource.text} During ${unit.years}, the larger historical setting included ${unit.theme.toLowerCase()}. ${unit.mustKnow[0]} ${unit.mustKnow[1]} The event ${firstYear} - ${firstEvent} helps place the document in time and shows why a single source must be read with outside knowledge. Taken together, the document and context suggest that power, rights, labor, land, or economic interests shaped how people responded to change.`,
      prompt: `Explain the historical circumstances surrounding this document. Then identify the development in ${unit.title} most directly connected to the document and use one outside event from the unit timeline to explain why it mattered.`,
      sourcing: firstSource.lens
    },
    {
      label: "Document 2",
      title: secondSource.title,
      type: secondSource.type,
      sourceLine: `Adapted from a ${secondSource.type.toLowerCase()} used as a Regents-style stimulus.`,
      image: `assets/source-${key}-2.png`,
      text: `${secondSource.text} This evidence belongs to a period when ${unit.overview} ${unit.mustKnow[2]} ${unit.mustKnow[3]} The timeline entry ${secondYear} - ${secondEvent} provides additional context for interpreting the document. A reader should consider what the source reveals directly, what it leaves out, and how the author's purpose, audience, or point of view may affect its usefulness as evidence.`,
      prompt: `Identify one effect of the development shown or described. Then explain how purpose, audience, point of view, or missing information could limit this document's usefulness as evidence.`,
      sourcing: secondSource.lens
    },
    {
      label: "Document 3",
      title: unit.civic.issue,
      type: "Civic literacy document set",
      sourceLine: `Adapted from a Civic Literacy Essay document packet on ${unit.civic.issue}.`,
      image: `assets/source-${key}-3.png`,
      text: `${unit.civic.context} A packet on this issue might include evidence from ${civicDocTitles}, and other documents connected to the same public problem. In a Regents-style task, the reader would use several documents to describe the historical circumstances, explain efforts by individuals, groups, or government to address the issue, and evaluate success or limits. The most effective response would connect document evidence to outside knowledge from ${unit.title} rather than simply summarizing the documents one at a time.`,
      prompt: `Identify the civic issue raised by this document, describe one effort to address it, and evaluate whether that effort was successful or limited. Use one outside fact from ${unit.title}.`,
      sourcing: "Use the document to build historical circumstances, then add outside evidence before judging success or limits."
    }
  ].map((source, index) => ({
    ...source,
    docId: `${unit.id}-source-${index + 1}`,
    unitId: unit.id,
    unitTitle: unit.title,
    imageAlt: `${unit.title} ${source.label} visual stimulus`
  }));
}

function pickDistractors(unitIndex, questionIndex, count = 3) {
  const start = (unitIndex * 5 + questionIndex * 2) % genericDistractors.length;
  const result = [];
  for (let i = 0; result.length < count; i += 1) {
    result.push(genericDistractors[(start + i) % genericDistractors.length]);
  }
  return result;
}

function questionVisualFor(unit, questionIndex) {
  if (!unit.regentsSources || !unit.regentsSources.length) {
    return {
      image: unit.image,
      imageAlt: `${unit.title} visual stimulus`
    };
  }
  if (questionIndex % 4 === 0) {
    return {
      image: unit.image,
      imageAlt: `${unit.title} unit overview visual stimulus`
    };
  }
  const source = unit.regentsSources[(questionIndex + unit.id.length) % unit.regentsSources.length];
  return {
    image: source.image,
    imageAlt: `${unit.title} ${source.label} visual stimulus`
  };
}

function withQuestionImage(unit, question, questionIndex) {
  const visual = questionVisualFor(unit, questionIndex);
  return {
    ...question,
    image: question.image || visual.image,
    imageAlt: question.imageAlt || visual.imageAlt
  };
}

function expandedSeqDocText(unit, doc, relationship) {
  return `${doc.text} This evidence appears during ${unit.years}, when ${unit.theme.toLowerCase()}. A stronger Regents response would explain the historical circumstances, use the document as evidence, and connect the evidence to ${relationship.toLowerCase()} rather than simply retelling the document. Outside information from the unit timeline or must-know list should be used to prove why the document matters.`;
}

function expandedCivicDocText(unit, evidence, index) {
  const civicMove = index < 4 ? "core evidence for the essay" : "extension evidence for outside information";
  return `${evidence} This is ${civicMove} because it connects ${unit.civic.issue.toLowerCase()} to public policy, rights, citizen action, or government power during ${unit.years}. A Regents-level response should explain the historical circumstances, identify an effort to address the issue, and judge whether the result solved the problem or left limits in place.`;
}

function makeGeneratedQuestion(unit, unitIndex, questionIndex, details) {
  const answerPosition = (unitIndex + questionIndex) % 4;
  const choices = (details.distractors || pickDistractors(unitIndex, questionIndex)).slice(0, 3);
  while (choices.length < 3) {
    choices.push(...pickDistractors(unitIndex, questionIndex + choices.length, 1));
  }
  choices.splice(answerPosition, 0, details.correct);
  return {
    stimulus: details.stimulus,
    question: details.question,
    choices,
    answer: answerPosition,
    skill: details.skill,
    explanation: details.explanation
  };
}

function buildExpandedUnitMc(unit, unitIndex) {
  const questions = [];
  let questionIndex = 0;
  const sourceA = unit.sourcePair[0];
  const sourceB = unit.sourcePair[1];
  const connectionTitle = unit.connection ? unit.connection[0] : "another unit";

  questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, {
    stimulus: `Document A is a ${sourceA.type.toLowerCase()} from ${unit.title}: ${sourceA.text} Document B is a ${sourceB.type.toLowerCase()}: ${sourceB.text} The documents are paired with the timeline entry ${unit.timeline[0][0]} - ${unit.timeline[0][1]}`,
    question: "Which synthesis would earn the strongest Regents credit?",
    correct: `The documents show how ${unit.theme.toLowerCase()} shaped a civic debate in ${unit.title}, and that debate can be connected to ${connectionTitle}.`,
    distractors: [
      "Document A names a date, so Document B should be ignored as weaker evidence.",
      "The sources prove that the conflict ended permanently during this unit.",
      "The documents describe private events that have no connection to government, rights, or public policy."
    ],
    skill: "Synthesis",
    explanation: "A high-scoring Regents answer uses both documents, historical context, outside knowledge, and a connection to a broader issue."
  }));
  questionIndex += 1;

  unit.mc.forEach((question, index) => {
    questions.push({
      ...question,
      stimulus: `Regents stimulus set: ${question.stimulus} Use this source with outside knowledge from ${unit.title}, especially ${unit.mustKnow[index % unit.mustKnow.length]}`,
      question: `${question.question} Choose the answer that is best supported by the stimulus and the unit context.`
    });
    questionIndex += 1;
  });

  unit.mustKnow.forEach((item, index) => {
    questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, {
      stimulus: `A paragraph-length review source for ${unit.title} states: "${item}" The source appears in a document set from ${unit.years} with a map, a political excerpt, and a timeline. Students must decide which claim is supported by the source and which choices are only partly true.`,
      question: "Which conclusion is best supported when the source is placed in historical context?",
      correct: `This detail helps explain ${unit.theme.toLowerCase()} in ${unit.title}.`,
      skill: unit.skills[index % unit.skills.length],
      explanation: `The correct answer connects a specific detail to the larger historical development for ${unit.id} ${unit.title}.`
    }));
    questionIndex += 1;
  });

  unit.timeline.forEach(([year, event], index) => {
    questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, {
      stimulus: `Document A is a timeline entry: ${year} - ${event} Document B is an excerpt explaining ${unit.theme.toLowerCase()}. Together, the documents ask students to distinguish historical context from simple chronology.`,
      question: "Which explanation best connects the event to the broader historical circumstances?",
      correct: `The event helps explain how ${unit.theme.toLowerCase()} developed during ${unit.years}.`,
      skill: "Chronological reasoning",
      explanation: `The event is an anchor for the period ${unit.years} and connects to the unit theme.`
    }));
    questionIndex += 1;
  });

  unit.civic.docs.forEach(([title, evidence], index) => {
    questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, {
      stimulus: `Civic Literacy document: ${title}. ${expandedCivicDocText(unit, evidence, index)} The document is part of an essay packet, so the answer must connect evidence to issue, effort, and result.`,
      question: "Which analysis best identifies the civic issue and the way the document should be used?",
      correct: `The document is evidence of ${unit.civic.issue} because it links public action or government power to a rights or policy problem.`,
      skill: "Civic literacy",
      explanation: `The document supports the larger civic issue of ${unit.civic.issue}.`
    }));
    questionIndex += 1;
  });

  unit.regentsSources.forEach((source) => {
    questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, {
      stimulus: `${source.label}: ${source.text}`,
      question: "Which statement best identifies how this source should be used on a Regents-style question?",
      correct: `It should be used with outside knowledge to support a claim about ${unit.theme.toLowerCase()}.`,
      skill: "Source analysis",
      explanation: `The source should be connected to the unit theme and supported with outside knowledge.`
    }));
    questionIndex += 1;
  });

  [...unit.seqSets.set1.docs, ...unit.seqSets.set2.docs].forEach((doc, index) => {
    const setName = index < unit.seqSets.set1.docs.length ? "Set 1" : "Set 2";
    const relationship = index < unit.seqSets.set1.docs.length ? unit.seqSets.set1.relationship : unit.seqSets.set2.relationship;
    questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, {
      stimulus: `${setName} stimulus: ${doc.title}. ${expandedSeqDocText(unit, doc, relationship)}`,
      question: "Which writing move would best strengthen a response to this stimulus?",
      correct: `Explain ${relationship.toLowerCase()} using the document and outside knowledge from ${unit.title}.`,
      skill: "SEQ writing",
      explanation: `Short Essay Questions require context plus a specific relationship or sourcing move.`
    }));
    questionIndex += 1;
  });

  const skillFrames = [
    {
      skill: "Historical context",
      stimulus: `A paragraph-length source about ${unit.title} includes the date range ${unit.years}, references ${unit.timeline[0][1]}, and describes ${unit.mustKnow[0]}`,
      question: "What should a student do first to answer this stimulus accurately?",
      correct: `Place the source in the broader context of ${unit.title}.`,
      explanation: "Context explains the broader circumstances surrounding a source before making a claim."
    },
    {
      skill: "Cause and effect",
      stimulus: `Two documents from ${unit.title} show a problem and a later response. One document describes ${unit.mustKnow[1]} Another document connects the issue to ${unit.civic.issue}.`,
      question: "Which analysis best matches this pair of documents?",
      correct: "The first document can help explain why the later response developed.",
      explanation: "Regents questions often ask students to connect a cause, response, and result."
    },
    {
      skill: "Comparison",
      stimulus: `A chart compares two developments in ${unit.title}. One side emphasizes ${unit.skills[0].toLowerCase()}; the other emphasizes ${unit.skills[1 % unit.skills.length].toLowerCase()}.`,
      question: "Which answer would best show comparison?",
      correct: "Identify one similarity or difference and support it with evidence from both sides of the chart.",
      explanation: "A comparison response must use evidence from both documents or both sides of a stimulus."
    },
    {
      skill: "Sourcing",
      stimulus: `A document from ${unit.title} gives a strong opinion about ${unit.civic.issue}. The source line identifies the author, audience, purpose, and date.`,
      question: "Which question should a student ask when evaluating this source?",
      correct: "How might the author's purpose or point of view shape the information in the document?",
      explanation: "Sourcing asks students to consider author, audience, purpose, bias, point of view, and reliability."
    }
  ];

  skillFrames.forEach((frame) => {
    questions.push(makeGeneratedQuestion(unit, unitIndex, questionIndex, frame));
    questionIndex += 1;
  });

  return questions.slice(0, 28).map((question, index) => withQuestionImage(unit, question, index));
}

function hydrateUnitBanks() {
  units.forEach((unit, unitIndex) => {
    const enhancement = unitStudyEnhancements[unit.id];
    if (enhancement) {
      unit.mustKnowDetailed = enhancement.mustKnow;
      unit.expandedTimeline = enhancement.timeline;
      unit.connection = enhancement.connection;
    }
    unit.regentsSources = buildRegentsSources(unit, unitIndex);
    unit.vocabulary = unitVocabulary[unit.id] || [];
    unit.mc = buildExpandedUnitMc(unit, unitIndex);
  });
}

hydrateUnitBanks();

const mixedExamQuestions = units.flatMap((unit, unitIndex) => {
  const count = unitIndex < 8 ? 9 : 8;
  return unit.mc.slice(0, count).map((question, index) => ({
    ...question,
    id: `exam-${unit.id}-${index}`,
    unitId: unit.id,
    unitTitle: unit.title
  }));
});

const defaultState = {
  activeUnit: "11.1",
  mode: "sources",
  seqSet: "set1",
  mcScope: "unit",
  mcIndex: 0,
  answers: {},
  drafts: {},
  timerSeconds: 0,
  timerRunning: false
};

let state = loadState();
let timerId = null;

const $ = (selector) => document.querySelector(selector);
const unitList = $("#unit-list");
const unitDetail = $("#unit-detail");
const unitSelect = $("#unit-select");
const modePanel = $("#mode-panel");
const toast = $("#toast");

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultState, ...(saved || {}) };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function currentUnit() {
  return units.find((unit) => unit.id === state.activeUnit) || units[0];
}

function allQuestions() {
  return units.flatMap((unit) =>
    unit.mc.map((question, index) => ({
      ...question,
      id: `${unit.id}-${index}`,
      unitId: unit.id,
      unitTitle: unit.title
    }))
  );
}

function scopedQuestions() {
  if (state.mode === "exam") {
    return mixedExamQuestions;
  }

  const unit = currentUnit();
  return unit.mc.map((question, index) => ({
    ...question,
    id: `${unit.id}-${index}`,
    unitId: unit.id,
    unitTitle: unit.title
  }));
}

function clampMcIndex() {
  const questions = scopedQuestions();
  if (state.mcIndex >= questions.length) {
    state.mcIndex = 0;
  }
}

function renderUnitList() {
  unitList.innerHTML = units.map((unit) => `
    <button class="unit-button ${unit.id === state.activeUnit ? "active" : ""}" type="button" data-unit="${escapeHtml(unit.id)}">
      <strong>${escapeHtml(unit.id)} ${escapeHtml(unit.title)}</strong>
      <span>${escapeHtml(unit.years)}</span>
    </button>
  `).join("");
}

function renderUnitSelect() {
  unitSelect.innerHTML = units.map((unit) => `
    <option value="${escapeHtml(unit.id)}">${escapeHtml(unit.id)} - ${escapeHtml(unit.title)}</option>
  `).join("");
  unitSelect.value = state.activeUnit;
}

function renderUnitDetail() {
  const unit = currentUnit();
  const detailedMustKnow = unit.mustKnowDetailed || unit.mustKnow.map((item) => [item, "Explain this using a document, a date, and one outside historical fact."]);
  const timeline = unit.expandedTimeline || unit.timeline;
  unitDetail.innerHTML = `
    <div class="unit-banner" style="--unit-image: url('${escapeHtml(unit.image)}')">
      <div>
        <div class="unit-meta">
          <span class="pill">${escapeHtml(unit.id)}</span>
          <span class="pill">${escapeHtml(unit.years)}</span>
          ${unit.skills.map((skill) => `<span class="skill-pill">${escapeHtml(skill)}</span>`).join("")}
        </div>
        <h3>${escapeHtml(unit.title)}</h3>
        <p>${escapeHtml(unit.essentialQuestion)}</p>
      </div>
    </div>
    <div class="unit-body">
      <div class="unit-columns">
        <div class="content-block">
          <h4>Unit Focus</h4>
          <p>${escapeHtml(unit.overview)}</p>
        </div>
        <div class="image-credit">${escapeHtml(unit.imageCredit)}</div>
      </div>
      <div class="unit-columns">
        <div class="content-block">
          <h4>Regents Must-Know Moves</h4>
          <ul>
            ${detailedMustKnow.map(([title, explanation]) => `<li><strong>${escapeHtml(title)}</strong> ${escapeHtml(explanation)}</li>`).join("")}
          </ul>
        </div>
        <div class="content-block">
          <h4>Anchor Timeline</h4>
          <ul class="timeline">
            ${timeline.map(([year, event]) => `<li><strong>${escapeHtml(year)}</strong> ${escapeHtml(event)}</li>`).join("")}
          </ul>
        </div>
      </div>
      ${unit.connection ? `
        <article class="connection-card">
          <span class="mini-label">Unit Connection</span>
          <h4>${escapeHtml(unit.title)} connects to ${escapeHtml(unit.connection[0])}</h4>
          <p>${escapeHtml(unit.connection[1])}</p>
        </article>
      ` : ""}
    </div>
  `;
}

function renderStats() {
  const entries = Object.values(state.answers);
  const correct = entries.filter((entry) => entry.correct).length;
  const accuracy = entries.length ? Math.round((correct / entries.length) * 100) : 0;
  const unitsTouched = new Set([
    ...entries.map((entry) => entry.unitId),
    ...Object.keys(state.drafts).map((key) => key.split(":")[1]).filter(Boolean)
  ]);

  $("#accuracy-stat").textContent = `${accuracy}%`;
  $("#accuracy-subtext").textContent = entries.length
    ? `${correct} correct out of ${entries.length} answered.`
    : "No questions answered yet.";
  $("#units-stat").textContent = `${unitsTouched.size} / ${units.length}`;
}

function renderModeTabs() {
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    const active = tab.dataset.mode === state.mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function renderModePanel() {
  renderModeTabs();
  if (state.mode === "mc") renderMcMode();
  if (state.mode === "exam") renderMcMode();
  if (state.mode === "study") renderStudyMode();
  if (state.mode === "vocab") renderVocabularyMode();
  if (state.mode === "cases") renderCasesMode();
  if (state.mode === "seq") renderSeqMode();
  if (state.mode === "civic") renderCivicMode();
  if (state.mode === "writing") renderWritingGuideMode();
  if (state.mode === "teacher") renderTeacherMode();
  if (state.mode === "sources") renderSourceMode();
}

function renderSourceMode() {
  const unit = currentUnit();
  const sources = unit.regentsSources || buildRegentsSources(unit, units.indexOf(unit));
  modePanel.innerHTML = `
    <div class="source-grid">
      ${sources.map((source) => `
        <article class="source-card regents-source">
          <figure>
            <img src="${escapeHtml(source.image)}" alt="${escapeHtml(source.imageAlt)}">
            <figcaption class="image-credit">${escapeHtml(source.type)}</figcaption>
          </figure>
          <div>
            <span class="document-label">${escapeHtml(source.label)}</span>
            <h3>${escapeHtml(source.title)}</h3>
            <div class="source-meta">
              <span><strong>Source:</strong> ${escapeHtml(source.sourceLine)}</span>
            </div>
            <p class="source-text">${escapeHtml(source.text)}</p>
            <p class="source-prompt"><strong>Short-response practice:</strong> ${escapeHtml(source.prompt)}</p>
            <p><strong>Sourcing move:</strong> ${escapeHtml(source.sourcing)}</p>
          </div>
        </article>
      `).join("")}
    </div>
    <article class="outline-card" style="margin-top: 1rem;">
      <span class="mini-label">Quick Drill</span>
      <h3>Source to claim</h3>
      <p>Write one claim that connects at least two documents to ${escapeHtml(unit.theme.toLowerCase())}. Then add one outside fact from the timeline or must-know list.</p>
      <div class="writing-area">
        <textarea data-draft-key="source:${escapeHtml(unit.id)}" placeholder="Claim + evidence + outside fact...">${escapeHtml(state.drafts[`source:${unit.id}`] || "")}</textarea>
        <span class="word-count" data-count-for="source:${escapeHtml(unit.id)}">0 words</span>
      </div>
    </article>
  `;
  updateWordCounts();
}

function getScoreSummary(questions) {
  const answered = questions.filter((question) => state.answers[question.id]);
  const correct = answered.filter((question) => state.answers[question.id].correct);
  const percent = answered.length ? Math.round((correct.length / answered.length) * 100) : 0;
  return {
    answered: answered.length,
    correct: correct.length,
    total: questions.length,
    percent,
    complete: answered.length === questions.length
  };
}

function getPlacement(summary) {
  if (!summary.answered) {
    return {
      label: "No placement yet",
      plan: "Students need to answer questions before a reteach recommendation can be made."
    };
  }
  if (!summary.complete) {
    return {
      label: "In progress",
      plan: "Students should finish the quiz before using the final score for placement."
    };
  }
  if (summary.percent < 65) {
    return {
      label: "Reteach group",
      plan: "Assign source-reading support, vocabulary review, and a small-group mini lesson before another quiz attempt."
    };
  }
  if (summary.percent < 80) {
    return {
      label: "Targeted practice",
      plan: "Assign correction analysis and two focused source sets on the missed skills."
    };
  }
  return {
    label: "Independent extension",
    plan: "Student is ready for timed mixed review, SEQ practice, or peer explanation work."
  };
}

function renderScoreSummary(questions) {
  const summary = getScoreSummary(questions);
  const placement = getPlacement(summary);
  return `
    <div class="score-grid">
      <article class="score-card">
        <span class="mini-label">Quiz Progress</span>
        <strong>${summary.answered} / ${summary.total}</strong>
        <p>${summary.complete ? "Quiz complete." : "Finish every question to lock in a final score."}</p>
      </article>
      <article class="score-card">
        <span class="mini-label">Score</span>
        <strong>${summary.percent}%</strong>
        <p>${summary.correct} correct out of ${summary.answered || 0} answered.</p>
      </article>
      <article class="score-card">
        <span class="mini-label">Placement</span>
        <strong>${escapeHtml(placement.label)}</strong>
        <p>${escapeHtml(placement.plan)}</p>
      </article>
    </div>
  `;
}

function renderCompactScoreSummary(questions) {
  const summary = getScoreSummary(questions);
  const placement = getPlacement(summary);
  return `
    <div class="score-compact">
      <span class="mini-label">Quiz Score</span>
      <strong>${summary.percent}%</strong>
      <p>${summary.answered}/${summary.total} answered. ${summary.complete ? "Final score ready." : "Finish quiz for final placement."}</p>
      <p><strong>${escapeHtml(placement.label)}:</strong> ${escapeHtml(placement.plan)}</p>
    </div>
  `;
}

function renderStudyMode() {
  const unit = currentUnit();
  const detailedMustKnow = unit.mustKnowDetailed || [];
  const timeline = unit.expandedTimeline || unit.timeline;
  modePanel.innerHTML = `
    <div class="study-grid">
      <article class="outline-card">
        <span class="mini-label">${escapeHtml(unit.id)} Regents Must-Know</span>
        <h3>${escapeHtml(unit.title)}</h3>
        <ul class="checklist">
          ${detailedMustKnow.map(([title, explanation]) => `<li><strong>${escapeHtml(title)}</strong> ${escapeHtml(explanation)}</li>`).join("")}
        </ul>
      </article>
      <article class="outline-card">
        <span class="mini-label">Unit Connection</span>
        <h3>${escapeHtml(unit.connection ? unit.connection[0] : "Across the course")}</h3>
        <p>${escapeHtml(unit.connection ? unit.connection[1] : "Connect the documents to another period, policy, case, or reform movement.")}</p>
      </article>
    </div>
    <div class="unit-columns" style="margin-top: 1rem;">
      <article class="source-card">
        <span class="mini-label">Expanded Timeline</span>
        <h3>${escapeHtml(unit.title)} timeline</h3>
        <ul class="timeline">
          ${timeline.map(([year, event]) => `<li><strong>${escapeHtml(year)}</strong> ${escapeHtml(event)}</li>`).join("")}
        </ul>
      </article>
      <article class="source-card">
        <span class="mini-label">All Unit Images</span>
        <h3>Visual course map</h3>
        <div class="gallery-grid">
          ${units.map((item) => `
            <article class="gallery-card">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)} visual">
              <div>
                <strong>${escapeHtml(item.id)}</strong>
                <span>${escapeHtml(item.title)}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </article>
    </div>
    <article class="source-card" style="margin-top: 1rem;">
      <span class="mini-label">Full Course Timeline</span>
      <h3>Events across all units</h3>
      <ul class="timeline">
        ${units.flatMap((item) => (item.expandedTimeline || item.timeline).map(([year, event]) =>
          `<li><strong>${escapeHtml(item.id)} ${escapeHtml(year)}</strong> ${escapeHtml(event)}</li>`
        )).join("")}
      </ul>
    </article>
  `;
}

function renderVocabularyMode() {
  const unit = currentUnit();
  const terms = unit.vocabulary || [];
  const draftKey = `vocab:${unit.id}`;
  modePanel.innerHTML = `
    <article class="vocab-hero">
      <figure>
        <img src="${escapeHtml(unit.image)}" alt="${escapeHtml(unit.title)} vocabulary visual">
      </figure>
      <div>
        <span class="mini-label">${escapeHtml(unit.id)} Vocabulary</span>
        <h3>Words students need to use like historians</h3>
        <p>These terms are not just definitions. Students should use them to explain historical context, civic issues, source purpose, and unit connections in MCQs, SEQs, and Civic Literacy Essay writing.</p>
      </div>
    </article>
    <div class="vocab-grid" style="margin-top: 1rem;">
      ${terms.map((item) => `
        <article class="vocab-card">
          <span class="term-badge">${escapeHtml(item.term)}</span>
          <p><strong>Meaning:</strong> ${escapeHtml(item.meaning)}</p>
          <p><strong>Regents use:</strong> ${escapeHtml(item.regentsUse)}</p>
        </article>
      `).join("")}
    </div>
    <div class="unit-columns" style="margin-top: 1rem;">
      <article class="outline-card">
        <span class="mini-label">Harder Vocabulary Challenge</span>
        <h3>Use terms as evidence, not decoration</h3>
        <ul class="checklist">
          <li>Choose two terms and explain how they fit the historical circumstances of ${escapeHtml(unit.title)}.</li>
          <li>Use one term to explain a civic issue, rights conflict, government action, or reform effort.</li>
          <li>Connect one term to another unit event: ${escapeHtml(unit.connection ? unit.connection[0] : "a related period")}.</li>
          <li>Write one sentence that could appear in an SEQ or Civic Literacy Essay body paragraph.</li>
        </ul>
      </article>
      <article class="source-card">
        <span class="mini-label">Student Practice</span>
        <h3>Vocabulary to Regents sentence</h3>
        <div class="writing-area">
          <textarea data-draft-key="${escapeHtml(draftKey)}" placeholder="Term 1 + meaning + Regents use. Term 2 + connection to a civic issue or another unit.">${escapeHtml(state.drafts[draftKey] || "")}</textarea>
          <span class="word-count" data-count-for="${escapeHtml(draftKey)}">0 words</span>
        </div>
      </article>
    </div>
  `;
  updateWordCounts();
}

function renderCasesMode() {
  const unit = currentUnit();
  const currentCases = courtCases.filter((item) => item.unitId === unit.id);
  const remainingCases = courtCases.filter((item) => item.unitId !== unit.id);
  modePanel.innerHTML = `
    <article class="outline-card">
      <span class="mini-label">Court Case Bank</span>
      <h3>Supreme Court and major court cases students must know</h3>
      <p>Use these cases to connect constitutional principles, civic issues, and historical developments. Current unit cases are listed first when available.</p>
    </article>
    ${currentCases.length ? `
      <div class="case-grid" style="margin-top: 1rem;">
        ${currentCases.map(renderCaseCard).join("")}
      </div>
    ` : ""}
    <div class="case-grid" style="margin-top: 1rem;">
      ${remainingCases.map(renderCaseCard).join("")}
    </div>
  `;
}

function renderCaseCard(item) {
  return `
    <article class="case-card">
      <div class="case-meta">
        <span class="pill">${escapeHtml(item.unitId)}</span>
        <span class="skill-pill">${escapeHtml(item.year)}</span>
        <span class="skill-pill">${escapeHtml(item.issue)}</span>
      </div>
      <h3>${escapeHtml(item.caseName)}</h3>
      <p><strong>Meaning:</strong> ${escapeHtml(item.meaning)}</p>
      <p><strong>Regents use:</strong> ${escapeHtml(item.regentsUse)}</p>
    </article>
  `;
}

function renderMcMode() {
  clampMcIndex();
  const questions = scopedQuestions();
  const question = questions[state.mcIndex];
  const response = question ? state.answers[question.id] : null;
  const isExamBank = state.mode === "exam";

  if (!question) {
    modePanel.innerHTML = `<div class="empty-note">No questions available.</div>`;
    return;
  }

  modePanel.innerHTML = `
    <div class="mc-layout">
      <article class="mc-card">
        <div class="mc-bank-status">
          <div>
            <span class="mini-label">${isExamBank ? "Full Review Bank" : "Unit Multiple Choice"}</span>
            <strong>${questions.length} stimulus-based questions</strong>
            <p>${isExamBank ? "Mixed review across all units for longer practice sets." : `Current unit bank for ${escapeHtml(currentUnit().id)} ${escapeHtml(currentUnit().title)}.`}</p>
          </div>
          <span class="pill">${isExamBank ? "80-100 question tab" : "28 per unit"}</span>
        </div>
        <div class="stimulus-box">
          <figure class="mc-stimulus-image">
            <img src="${escapeHtml(question.image)}" alt="${escapeHtml(question.imageAlt || "Question visual stimulus")}">
            <figcaption>${escapeHtml(question.skill)} visual stimulus</figcaption>
          </figure>
          <span class="mini-label">${escapeHtml(question.unitId)} ${escapeHtml(question.unitTitle)} - ${escapeHtml(question.skill)}</span>
          <p>${escapeHtml(question.stimulus)}</p>
        </div>
        <div>
          <h3>${escapeHtml(question.question)}</h3>
          <div class="choice-list">
            ${question.choices.map((choice, index) => {
              const selected = response && response.choice === index;
              const isCorrect = response && index === question.answer;
              const isIncorrect = selected && !response.correct;
              const resultClass = isCorrect ? "correct" : isIncorrect ? "incorrect" : "";
              return `
                <button class="choice-button ${resultClass}" type="button" data-choice="${index}" ${response ? "disabled" : ""}>
                  ${String.fromCharCode(65 + index)}. ${escapeHtml(choice)}
                </button>
              `;
            }).join("")}
          </div>
        </div>
        <div class="answer-actions">
          <button class="outline-button" type="button" data-mc-prev>Previous</button>
          <span class="word-count">Question ${state.mcIndex + 1} of ${questions.length}</span>
          <button class="solid-button" type="button" data-mc-next>Next</button>
        </div>
        ${renderScoreSummary(questions)}
      </article>
      <aside class="feedback-box">
        <span class="mini-label">Instant Feedback</span>
        ${response ? `
          <strong>${response.correct ? "Correct" : "Not yet"}</strong>
          <p>${escapeHtml(question.explanation)}</p>
        ` : `
          <strong>Read the stimulus first.</strong>
          <p>Choose the answer that the stimulus and your outside knowledge support best.</p>
        `}
        ${renderCompactScoreSummary(questions)}
        <div class="panel-actions" style="margin-top: 1rem;">
          <button class="outline-button" type="button" data-reset-mc>Reset MC Progress</button>
        </div>
      </aside>
    </div>
  `;
}

function renderSeqMode() {
  const unit = currentUnit();
  const seq = unit.seqSets[state.seqSet] || unit.seqSets.set1;
  const draftKey = `seq:${unit.id}:${state.seqSet}`;

  modePanel.innerHTML = `
    <div class="seq-toolbar" role="group" aria-label="SEQ set selector">
      <button class="chip-button ${state.seqSet === "set1" ? "active" : ""}" type="button" data-seq-set="set1">Set 1: Relationships</button>
      <button class="chip-button ${state.seqSet === "set2" ? "active" : ""}" type="button" data-seq-set="set2">Set 2: Sourcing</button>
    </div>
    <article class="outline-card">
      <span class="mini-label">${escapeHtml(unit.id)} ${escapeHtml(unit.title)}</span>
      <h3>${escapeHtml(seq.title)}</h3>
      <p>${escapeHtml(seq.prompt)} Include historical context, evidence from the documents, explanation of the relationship or sourcing move, and outside information from a different but connected event.</p>
    </article>
    <div class="guide-grid" style="margin-top: 1rem;">
      <article class="guide-card">
        <span class="mini-label">SEQ Paragraph 1</span>
        <h3>Historical Context + Answer + Evidence + Analysis</h3>
        <ul class="checklist">
          <li><strong>Historical Context:</strong> During the time period of... / At this point in United States history...</li>
          <li><strong>Restate the Prompt:</strong> One major cause, effect, or significance of ___ was...</li>
          <li><strong>Cite Evidence:</strong> According to the document... / The document states...</li>
          <li><strong>Explain / Analyze:</strong> This was significant because... / As a result...</li>
          <li><strong>Outside Information:</strong> This connects to another event, such as ${escapeHtml(unit.connection ? unit.connection[0] : "a related unit event")}.</li>
        </ul>
      </article>
      <article class="guide-card">
        <span class="mini-label">RACESO</span>
        <h3>Use this for each body paragraph</h3>
        <ul class="checklist">
          <li><strong>R - Restate:</strong> Rewrite the question or prompt in your own answer.</li>
          <li><strong>A - Answer:</strong> Give the direct historical answer.</li>
          <li><strong>C - Cite:</strong> Use document evidence or specific historical evidence.</li>
          <li><strong>E - Explain:</strong> Explain how the evidence proves the answer.</li>
          <li><strong>S - Similar Civic Issue:</strong> Connect to another event with a similar issue or conflict.</li>
          <li><strong>O - Outside Information:</strong> Add a fact not directly stated in the document.</li>
        </ul>
      </article>
    </div>
    <div class="seq-grid" style="margin-top: 1rem;">
      ${seq.docs.map((doc) => `
        <article class="seq-card">
          <span class="mini-label">${escapeHtml(doc.label)}</span>
          <h3>${escapeHtml(doc.title)}</h3>
          <p class="source-text">${escapeHtml(expandedSeqDocText(unit, doc, seq.relationship))}</p>
        </article>
      `).join("")}
    </div>
    <article class="outline-card challenge-card" style="margin-top: 1rem;">
      <span class="mini-label">Regents Challenge</span>
      <h3>Make the short response harder on purpose</h3>
      <p>After writing the basic answer, add one sentence that explains why a wrong interpretation would be tempting but incomplete. This forces students to distinguish evidence, analysis, and outside information.</p>
    </article>
    <div class="unit-columns" style="margin-top: 1rem;">
      <article class="outline-card">
        <span class="mini-label">Writing Checks</span>
        <h3>Score-building checklist</h3>
        <ul class="checklist">
          <li>Paragraph 1: historical context, restated prompt, answer, evidence, analysis, outside information.</li>
          <li>Paragraph 2: repeat the same structure with the second document or second part of the task.</li>
          <li>Conclusion: overall, in conclusion, therefore, or ultimately connect both paragraphs together.</li>
          <li>For Set 1, explain the relationship. For Set 2, explain audience, purpose, bias, or point of view.</li>
        </ul>
      </article>
      <article class="source-card">
        <span class="mini-label">Draft Space</span>
        <h3>Two to three paragraphs</h3>
        <div class="writing-area">
          <textarea data-draft-key="${escapeHtml(draftKey)}" placeholder="Context. Evidence from Doc 1 and Doc 2. Relationship or sourcing analysis. Outside knowledge.">${escapeHtml(state.drafts[draftKey] || "")}</textarea>
          <span class="word-count" data-count-for="${escapeHtml(draftKey)}">0 words</span>
        </div>
      </article>
    </div>
  `;
  updateWordCounts();
}

function renderCivicMode() {
  const unit = currentUnit();
  const civic = unit.civic;
  const draftKey = `civic:${unit.id}`;

  modePanel.innerHTML = `
    <div class="guide-grid">
      <article class="guide-card">
        <span class="mini-label">What Is A Civic Issue?</span>
        <h3>${escapeHtml(civicIssueGuide.definition)}</h3>
        <ul class="checklist">
          ${civicIssueGuide.examples.slice(0, 3).map(([example, why]) => `<li><strong>${escapeHtml(example)}:</strong> ${escapeHtml(why)}</li>`).join("")}
        </ul>
      </article>
      <article class="guide-card">
        <span class="mini-label">What It Is Not</span>
        <h3>Not every topic is a civic issue.</h3>
        <ul class="checklist">
          ${civicIssueGuide.nonExamples.slice(0, 3).map(([example, why]) => `<li><strong>${escapeHtml(example)}:</strong> ${escapeHtml(why)}</li>`).join("")}
        </ul>
      </article>
    </div>
    <div class="civic-issue">
      <article class="outline-card">
        <span class="mini-label">${escapeHtml(unit.id)} Civic Literacy Issue</span>
        <h3>${escapeHtml(civic.issue)}</h3>
        <p>${escapeHtml(civic.context)}</p>
      </article>
      <article class="outline-card">
        <span class="mini-label">Essay Task</span>
        <h3>Build the argument</h3>
        <ul class="checklist">
          ${civic.task.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>
    </div>
    <article class="outline-card" style="margin-top: 1rem;">
      <span class="mini-label">Civic Literacy Essay Format</span>
      <h3>Six paragraphs: issue, context, four document body paragraphs, conclusion</h3>
      <ul class="checklist">
        <li><strong>Paragraph 1 - Introduction:</strong> Define civic issue, identify the issue, explain efforts made, and evaluate success.</li>
        <li><strong>Paragraph 2 - Historical Context:</strong> Explain what was happening during the time period surrounding all four core documents.</li>
        <li><strong>Paragraphs 3-5:</strong> Focus on Documents 1, 2, and 3. Introduce evidence, explain it, and add outside information.</li>
        <li><strong>Paragraph 6:</strong> Focus on Document 4, add outside information, then conclude with overall success or limits.</li>
      </ul>
    </article>
    <div class="civic-grid" style="margin-top: 1rem;">
      ${civic.docs.map(([title, evidence, question], index) => `
        <article class="civic-doc">
          <span class="doc-number">${index + 1}</span>
          <h3>${escapeHtml(title)}</h3>
          <span class="skill-pill">${index < 4 ? "Core essay document" : "Extension document"}</span>
          <p>${escapeHtml(expandedCivicDocText(unit, evidence, index))}</p>
          <p><strong>Harder short response:</strong> ${escapeHtml(question)} Then explain one success and one limit of the effort using outside information.</p>
        </article>
      `).join("")}
    </div>
    <div class="unit-columns" style="margin-top: 1rem;">
      <article class="outline-card">
        <span class="mini-label">Thesis Builder</span>
        <h3>Claim frame</h3>
        <p>Because ${escapeHtml(civic.issue.toLowerCase())} created conflict over rights and government power, individuals, groups, and government responded through specific actions. These efforts were successful to the extent that they changed law, policy, or public behavior, but limits remained.</p>
      </article>
      <article class="source-card">
        <span class="mini-label">Essay Draft</span>
        <h3>Civic Literacy Essay</h3>
        <div class="writing-area">
          <textarea data-draft-key="${escapeHtml(draftKey)}" placeholder="Historical circumstances. Efforts to address the issue. Success, limits, and impact. Use documents and outside knowledge.">${escapeHtml(state.drafts[draftKey] || "")}</textarea>
          <span class="word-count" data-count-for="${escapeHtml(draftKey)}">0 words</span>
        </div>
      </article>
    </div>
  `;
  updateWordCounts();
}

function renderWritingGuideMode() {
  modePanel.innerHTML = `
    <div class="guide-grid">
      <article class="guide-card">
        <span class="mini-label">SEQ Format</span>
        <h3>Paragraph 1 and Paragraph 2 use the same structure</h3>
        <div class="guide-step">
          <p><strong>Step 1: Historical Context.</strong> During the time period of... / At this point in United States history... / A major issue facing the nation was...</p>
        </div>
        <div class="guide-step">
          <p><strong>Step 2: Restate the Prompt.</strong> One major cause, effect, or significance of ___ was... / The historical development of ___ led to...</p>
        </div>
        <div class="guide-step">
          <p><strong>Step 3: Cite Evidence.</strong> According to the document... / The document states... / This evidence demonstrates...</p>
        </div>
        <div class="guide-step">
          <p><strong>Step 4: Explain / Analyze.</strong> This was significant because... / As a result... / This ultimately led to...</p>
        </div>
        <div class="guide-step">
          <p><strong>Step 5: Outside Information.</strong> For example... / Another example of this was... / This connects to...</p>
        </div>
      </article>
      <article class="guide-card">
        <span class="mini-label">RACESO Meaning</span>
        <h3>A repeatable paragraph formula</h3>
        <ul class="checklist">
          <li><strong>R - Restate</strong> the question or prompt.</li>
          <li><strong>A - Answer</strong> the question directly.</li>
          <li><strong>C - Cite</strong> document evidence.</li>
          <li><strong>E - Explain</strong> the evidence by connecting it to the claim.</li>
          <li><strong>S - Similar civic issue or development</strong> from another event.</li>
          <li><strong>O - Outside information</strong> that is not directly stated in the document.</li>
        </ul>
      </article>
    </div>
    <div class="guide-grid" style="margin-top: 1rem;">
      <article class="guide-card">
        <span class="mini-label">SEQ Conclusion</span>
        <h3>Brief but purposeful</h3>
        <p>Overall... / In conclusion... / Therefore... / Ultimately... Summarize the argument and connect both paragraphs together.</p>
      </article>
      <article class="guide-card">
        <span class="mini-label">Key Difference</span>
        <h3>SEQ vs. Civic Literacy Essay</h3>
        <p><strong>SEQ:</strong> Usually 2 body paragraphs, focuses on one historical task, uses fewer documents, and emphasizes historical analysis.</p>
        <p><strong>Civic Literacy Essay:</strong> Usually 6 paragraphs, focuses on one civic issue, uses all four core documents, includes outside information, and evaluates success of efforts.</p>
      </article>
    </div>
    <article class="source-card" style="margin-top: 1rem;">
      <span class="mini-label">Civic Literacy Essay Format</span>
      <h3>Six-paragraph structure</h3>
      <ul class="checklist">
        <li><strong>Paragraph 1 - Introduction:</strong> A civic issue is... One civic issue shown in these documents is... Efforts to address this issue included... These efforts were successful or had limited success because...</li>
        <li><strong>Paragraph 2 - Historical Context:</strong> During this period in American history... The nation was experiencing... This issue developed because...</li>
        <li><strong>Paragraph 3 - Document 1:</strong> Document 1 states... This demonstrates... This was important because... An additional example was...</li>
        <li><strong>Paragraph 4 - Document 2:</strong> According to Document 2... This evidence suggests... This led to... Outside information that supports this is...</li>
        <li><strong>Paragraph 5 - Document 3:</strong> Document 3 explains... This is significant because... As a result... This can also be seen in...</li>
        <li><strong>Paragraph 6 - Document 4 + Conclusion:</strong> Use evidence, explain it, add outside information, then conclude: Overall... Ultimately, the efforts to address this civic issue...</li>
      </ul>
    </article>
  `;
}

function unitPerformanceRows() {
  return units.map((unit) => {
    const questions = unit.mc.map((question, index) => ({
      ...question,
      id: `${unit.id}-${index}`,
      unitId: unit.id,
      unitTitle: unit.title
    }));
    const summary = getScoreSummary(questions);
    const placement = getPlacement(summary);
    const missedSkills = questions
      .filter((question) => state.answers[question.id] && !state.answers[question.id].correct)
      .map((question) => question.skill);
    const skillSet = [...new Set(missedSkills)].slice(0, 4);
    return { unit, summary, placement, skillSet };
  });
}

function renderTeacherMode() {
  const rows = unitPerformanceRows();
  const attempted = rows.filter((row) => row.summary.answered);
  const reteach = rows.filter((row) => row.summary.complete && row.summary.percent < 65);
  const targeted = rows.filter((row) => row.summary.complete && row.summary.percent >= 65 && row.summary.percent < 80);
  modePanel.innerHTML = `
    <div class="teacher-grid">
      <article class="teacher-card">
        <span class="mini-label">Teacher Dashboard</span>
        <h3>Reteach placement based on quiz performance</h3>
        <p>Placement appears after students complete a 28-question unit quiz. Scores below 65% go to reteach, 65-79% go to targeted practice, and 80% or higher go to independent extension.</p>
      </article>
      <article class="teacher-card">
        <span class="mini-label">Classroom Use</span>
        <h3>Suggested groups</h3>
        <p><strong>${reteach.length}</strong> unit result(s) in reteach. <strong>${targeted.length}</strong> unit result(s) in targeted practice. <strong>${attempted.length}</strong> unit(s) have student data in this browser.</p>
      </article>
    </div>
    <div class="teacher-grid" style="margin-top: 1rem;">
      ${rows.map(({ unit, summary, placement, skillSet }) => `
        <article class="teacher-card ${summary.complete && summary.percent < 65 ? "needs-reteach" : summary.complete && summary.percent >= 80 ? "on-track" : ""}">
          <span class="mini-label">${escapeHtml(unit.id)} ${escapeHtml(unit.title)}</span>
          <h3>${escapeHtml(placement.label)}</h3>
          <p><strong>Score:</strong> ${summary.answered ? `${summary.percent}% (${summary.correct}/${summary.answered})` : "No data yet"} ${summary.complete ? "complete" : "in progress"}</p>
          <p>${escapeHtml(placement.plan)}</p>
          <p><strong>Reteach focus:</strong> ${skillSet.length ? escapeHtml(skillSet.join(", ")) : "Use source reading, vocabulary, and historical context first."}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function selectUnit(unitId) {
  state.activeUnit = unitId;
  state.mcIndex = 0;
  saveState();
  renderUnitList();
  renderUnitSelect();
  renderUnitDetail();
  renderModePanel();
  renderStats();
}

function setMode(mode) {
  state.mode = mode;
  saveState();
  renderModePanel();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function handleChoice(choiceIndex) {
  const questions = scopedQuestions();
  const question = questions[state.mcIndex];
  if (!question) return;

  const correct = choiceIndex === question.answer;
  state.answers[question.id] = {
    choice: choiceIndex,
    correct,
    unitId: question.unitId
  };
  saveState();
  renderMcMode();
  renderStats();
  showToast(correct ? "Correct. Keep the streak going." : "Marked. Read the explanation and try the next one.");
}

function updateWordCounts() {
  document.querySelectorAll("[data-count-for]").forEach((counter) => {
    const key = counter.dataset.countFor;
    const text = state.drafts[key] || "";
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    counter.textContent = `${words} ${words === 1 ? "word" : "words"}`;
  });
}

function updateTimerDisplay() {
  const minutes = Math.floor(state.timerSeconds / 60).toString().padStart(2, "0");
  const seconds = (state.timerSeconds % 60).toString().padStart(2, "0");
  $("#timer-display").textContent = `${minutes}:${seconds}`;
  $("#timer-toggle").textContent = state.timerRunning ? "Pause" : "Start";
  $("#timer-toggle").setAttribute("aria-label", state.timerRunning ? "Pause timer" : "Start timer");
}

function startTimerLoop() {
  window.clearInterval(timerId);
  if (!state.timerRunning) return;
  timerId = window.setInterval(() => {
    state.timerSeconds += 1;
    saveState();
    updateTimerDisplay();
  }, 1000);
}

function resetMcProgress() {
  state.answers = {};
  state.mcIndex = 0;
  saveState();
  renderModePanel();
  renderStats();
  showToast("Multiple choice progress reset.");
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const scrollButton = event.target.closest("[data-scroll-target]");
    if (scrollButton) {
      const target = document.getElementById(scrollButton.dataset.scrollTarget);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const unitButton = event.target.closest("[data-unit]");
    if (unitButton) {
      selectUnit(unitButton.dataset.unit);
    }

    const tab = event.target.closest("[data-mode]");
    if (tab) {
      setMode(tab.dataset.mode);
    }

    const choice = event.target.closest("[data-choice]");
    if (choice) {
      handleChoice(Number(choice.dataset.choice));
    }

    if (event.target.closest("[data-mc-next]")) {
      const questions = scopedQuestions();
      state.mcIndex = (state.mcIndex + 1) % questions.length;
      saveState();
      renderMcMode();
    }

    if (event.target.closest("[data-mc-prev]")) {
      const questions = scopedQuestions();
      state.mcIndex = (state.mcIndex - 1 + questions.length) % questions.length;
      saveState();
      renderMcMode();
    }

    const scopeButton = event.target.closest("[data-mc-scope]");
    if (scopeButton) {
      state.mcScope = scopeButton.dataset.mcScope;
      state.mcIndex = 0;
      saveState();
      renderMcMode();
    }

    const seqButton = event.target.closest("[data-seq-set]");
    if (seqButton) {
      state.seqSet = seqButton.dataset.seqSet;
      saveState();
      renderSeqMode();
    }

    if (event.target.closest("[data-reset-mc]")) {
      resetMcProgress();
    }
  });

  document.addEventListener("input", (event) => {
    const draft = event.target.closest("[data-draft-key]");
    if (!draft) return;
    state.drafts[draft.dataset.draftKey] = draft.value;
    saveState();
    updateWordCounts();
    renderStats();
  });

  unitSelect.addEventListener("change", (event) => {
    selectUnit(event.target.value);
  });

  $("#timer-toggle").addEventListener("click", () => {
    state.timerRunning = !state.timerRunning;
    saveState();
    updateTimerDisplay();
    startTimerLoop();
  });

  $("#timer-reset").addEventListener("click", () => {
    state.timerSeconds = 0;
    state.timerRunning = false;
    saveState();
    updateTimerDisplay();
    startTimerLoop();
  });
}

function init() {
  renderUnitList();
  renderUnitSelect();
  renderUnitDetail();
  renderModePanel();
  renderStats();
  updateTimerDisplay();
  bindEvents();
  startTimerLoop();
}

init();
