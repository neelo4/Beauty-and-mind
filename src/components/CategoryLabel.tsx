type CategoryLabelProps = {
  children: string
  size?: 'small' | 'medium' | 'large'
}

const sizeClasses = {
  small: 'text-[1.02rem]',
  medium: 'text-[1.2rem]',
  large: 'text-[1.35rem] md:text-[1.6rem]',
}

const CategoryLabel = ({ children, size = 'small' }: CategoryLabelProps) => (
  <span className={`font-serif italic leading-none text-accent ${sizeClasses[size]}`}>{children}</span>
)

export default CategoryLabel
