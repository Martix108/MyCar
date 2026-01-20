import { Carousel } from '@mantine/carousel'
import { Image } from '@mantine/core'
import classes from './AdPageCarousel.module.css'

interface Props {
    photos: string[]
}

export function AdCarousel({ photos }: Props) {
    if (!photos.length) return null

    return (
        <Carousel
            withIndicators
            withControls
            height={500}
            draggable
            slideGap="md"
            controlSize={60}
            controlsOffset="xs"
            classNames={classes}
        >
            {photos.map((src, i) => (
                <Carousel.Slide key={i}>
                    <Image
                        src={src}
                        alt={`Zdjęcie ${i + 1}`}
                        height={500}
                        radius="md"
                    />
                </Carousel.Slide>
            ))}
        </Carousel>
    )
}
