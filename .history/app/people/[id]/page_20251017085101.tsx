import Image from "next/image";
import Link from "next/link";
import { getPersonData } from "@/lib/jikan-api";

export default async function PeoplePage({ params }: { params: { id: string } }) {
  const personId = parseInt(params.id);

  if (isNaN(personId)) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-red-500 mb-2">404</h1>
          <p className="text-gray-600 dark:text-gray-400">ID tidak valid</p>
        </div>
      </div>
    );
  }

  try {
    const person = await getPersonData(personId);

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Hero Section */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden mb-8">
            <div className="relative h-48 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600">
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
            
            <div className="relative px-6 md:px-10 pb-8">
              <div className="flex flex-col md:flex-row gap-6 -mt-20">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden ring-4 ring-white dark:ring-gray-800 shadow-2xl">
                    <Image
                      src={person.images.jpg.image_url}
                      alt={person.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Profile Info */}
                <div className="flex-1 mt-6 md:mt-8">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                    {person.name}
                  </h1>
                  
                  {person.given_name && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {person.given_name}
                      </span>
                      {person.family_name && (
                        <span className="text-sm text-gray-400 dark:text-gray-500">
                          ({person.family_name})
                        </span>
                      )}
                    </div>
                  )}

                  {person.alternate_names?.length > 0 && (
                    <div className="flex items-start gap-2 mb-4">
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-full">
                        Alias
                      </span>
                      <p className="text-sm text-gray-600 dark:text-gray-400 pt-1">
                        {person.alternate_names.join(", ")}
                      </p>
                    </div>
                  )}

                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
                    {person.about ? person.about.split("\n").slice(0, 2).join(" ") : "Tidak ada deskripsi."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Voice Acting Roles */}
          {person.voices && person.voices.length > 0 && (
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Peran Suara di Anime
                </h2>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {person.voices.map((role: any) => (
                  <Link
                    key={role.anime.mal_id}
                    href={`/anime/${role.anime.mal_id}`}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <Image
                          src={role.anime.images.jpg.image_url}
                          alt={role.anime.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                      
                      <div className="p-4">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white line-clamp-2 mb-1">
                          {role.anime.title}
                        </p>
                        <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                          {role.character.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {role.role}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Staff Roles */}
          {person.anime && person.anime.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Staf di Anime
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {person.anime.map((job: any) => (
                  <Link
                    key={job.anime.mal_id}
                    href={`/anime/${job.anime.mal_id}`}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 line-clamp-2">
                            {job.anime.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full">
                              {job.position}
                            </span>
                          </div>
                        </div>
                        
                        <svg 
                          className="w-5 h-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error(error);
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-400 dark:text-gray-600 mb-2">404</h1>
          <p className="text-gray-600 dark:text-gray-400">Data tidak ditemukan</p>
        </div>
      </div>
    );
  }
}import Image from "next/image";
import Link from "next/link";
import { getPersonData } from "@/lib/jikan-api";

export default async function PeoplePage({ params }: { params: { id: string } }) {
  const personId = parseInt(params.id);

  if (isNaN(personId)) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-red-500 mb-2">404</h1>
          <p className="text-gray-600 dark:text-gray-400">ID tidak valid</p>
        </div>
      </div>
    );
  }

  try {
    const person = await getPersonData(personId);

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Hero Section */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden mb-8">
            <div className="relative h-48 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600">
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
            
            <div className="relative px-6 md:px-10 pb-8">
              <div className="flex flex-col md:flex-row gap-6 -mt-20">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden ring-4 ring-white dark:ring-gray-800 shadow-2xl">
                    <Image
                      src={person.images.jpg.image_url}
                      alt={person.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Profile Info */}
                <div className="flex-1 mt-6 md:mt-8">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                    {person.name}
                  </h1>
                  
                  {person.given_name && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {person.given_name}
                      </span>
                      {person.family_name && (
                        <span className="text-sm text-gray-400 dark:text-gray-500">
                          ({person.family_name})
                        </span>
                      )}
                    </div>
                  )}

                  {person.alternate_names?.length > 0 && (
                    <div className="flex items-start gap-2 mb-4">
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-full">
                        Alias
                      </span>
                      <p className="text-sm text-gray-600 dark:text-gray-400 pt-1">
                        {person.alternate_names.join(", ")}
                      </p>
                    </div>
                  )}

                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
                    {person.about ? person.about.split("\n").slice(0, 2).join(" ") : "Tidak ada deskripsi."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Voice Acting Roles */}
          {person.voices && person.voices.length > 0 && (
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Peran Suara di Anime
                </h2>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {person.voices.map((role: any, index: number) => (
                  <Link
                    key={`${role.anime.mal_id}-${role.character.mal_id}-${index}`}
                    href={`/anime/${role.anime.mal_id}`}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <Image
                          src={role.anime.images.jpg.image_url}
                          alt={role.anime.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                      
                      <div className="p-4">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white line-clamp-2 mb-1">
                          {role.anime.title}
                        </p>
                        <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                          {role.character.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {role.role}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Staff Roles */}
          {person.anime && person.anime.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Staf di Anime
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {person.anime.map((job: any, index: number) => (
                  <Link
                    key={`${job.anime.mal_id}-${job.position}-${index}`}
                    href={`/anime/${job.anime.mal_id}`}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 line-clamp-2">
                            {job.anime.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full">
                              {job.position}
                            </span>
                          </div>
                        </div>
                        
                        <svg 
                          className="w-5 h-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error(error);
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-400 dark:text-gray-600 mb-2">404</h1>
          <p className="text-gray-600 dark:text-gray-400">Data tidak ditemukan</p>
        </div>
      </div>
    );
  }
}