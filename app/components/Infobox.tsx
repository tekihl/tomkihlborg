import {sanityFetch} from '@/sanity/lib/live'
import {urlFor} from '@/sanity/lib/image'
import {bioQuery, type Bio, type BioEntry, type BioLine} from '@/sanity/lib/queries'

type BioLineWithText = BioLine & {
    text: string
}

function getEntryLines(entry: BioEntry) {
    return [entry.line1, entry.line2, entry.line3, entry.line4].filter(
        (line): line is BioLineWithText => Boolean(line?.text)
    )
}

export default async function Infobox() {
    const {data: bio} = (await sanityFetch({query: bioQuery})) as {data: Bio}
    const name = bio?.name ?? 'Tom Kihlborg'
    const imageSrc = bio?.image
        ? urlFor(bio.image).width(600).auto('format').url()
        : '/images/JCR-tom-photo.jpg'
    const bioCategories = bio?.bioCategories ?? []

    return (
        <aside className="infobox">
            <div className="infobox-heading-wrapper">
                <h3 className="infobox-heading">{name}</h3>
            </div>
            <div className="infobox-image-wrapper">
                <img className="infobox-image" src={imageSrc} alt={name} />
                {bio?.imageDescription ? (
                    <p className="image-description">{bio.imageDescription}</p>
                ) : null}
            </div>

            {bioCategories.map((bioCategory, categoryIndex) => (
                <div className="bio-wrapper" key={`${categoryIndex}-${bioCategory.category}`}>
                    <p className="bio-title">{bioCategory.category}</p>
                    <div className="bio-text-wrapper">
                        {(bioCategory.items ?? []).map((entry, index) => (
                            <p className="bio-text" key={index}>
                                {getEntryLines(entry).map((line, lineIndex) => (
                                    <span key={`${lineIndex}-${line.text}`}>
                                        {line.url ? (
                                            <a href={line.url} target="_blank" rel="noreferrer">
                                                {line.text}
                                            </a>
                                        ) : (
                                            line.text
                                        )}
                                        <br />
                                    </span>
                                ))}
                            </p>
                        ))}
                    </div>
                </div>
            ))}
        </aside>
    )
}
