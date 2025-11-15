import React from 'react'
import ThemeToggleButton from './ThemeToggleButton'

export function DiscordNavBar() {
  return (
    <div>
        {/* nav Tag */}
		<nav className='bg-discord-dark-blurple shadow-(--shadow-discord)'>
			 {/* logo Tag */}
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex justify-between h-16 items-center'>
					<div className='shrink-0'>
						<img className='h-8 w-auto' src="https://codehelp-discord-clone.netlify.app/images/logo.svg" alt="Discord logo" />
					</div>
					{/* nav list */}
					<div className='hidden md:flex flex-row gap-6'>
						<ul className='flex flex-row gap-6 items-center'>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Download</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Nitro</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Discover</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Safety</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Support</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Blog</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
							<li className='group'>
								<a href="#" className='text-white font-semibold text-sm hover:text-gray-200 transition-colors'>Careers</a>
								<div className='h-0.5 w-0 group-hover:w-full bg-white transition-all duration-300'></div>
							</li>
						</ul>
					</div>
					<div className='flex items-center gap-3'>
						{/* Button , toggle button */}
						<div className='rounded-full bg-white px-4 py-2 hover:scale-105 hover:shadow-lg cursor-pointer transition-all duration-200'>
							<button className='text-discord-blurple text-sm font-bold cursor-pointer'>
								Open Discord
							</button>
						</div>
						<ThemeToggleButton/>
					</div>
				</div>
			</div>
		</nav>
    </div>
  )
}

export default DiscordNavBar