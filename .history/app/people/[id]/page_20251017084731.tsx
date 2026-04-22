import Image from "next/image";
import Link from "next/link";
import { getPersonData } from "@/lib/jikan-api";

export default async function PeoplePage({ params }: { params: { id: string } }) {
  const personId = parseInt(params.id);

  if (isNaN(personId)) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-red-500 text-2xl font-bold">ID tidak valid</h1>
      </div>
    );
  }

  try {
    const person = await getPersonData(personId);

    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
            <Image
              src={person.images.jpg.image_url}
              alt={person.name}
              width={200}
              height={300}
              className="rounded-xl shadow-lg"
            />
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
                {person.name}
              </h1>
              {person.given_name && (
                <p className="text-lg text-gray-500 dark:text-gray-400">
                  {person.given_name} {person.family_name && `(${person.family_name})`}
                </p>
              )}
              {person.alternate_names?.length > 0 && (
                <p className="text-sm text-gray-400 italic">
                  Alias: {person.alternate_names.join(", ")}
                </p>
              )}
              <p className="text-gray-600 dark:text-gray-300 mt-3">
                {person.about ? person.about.split("\n")[0] : "Tidak ada deskripsi."}
              </p>
            </div>
          </div>

          <hr className="border-gray-300 dark:border-gray-700 mb-8" />

          {/* Anime Roles */}
          {person.voices && person.voices.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-purple-600">Peran Suara di Anime</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {person.voices.map((role: any) => (
                  <Link
                    key={role.anime.mal_id}
                    href={`/anime/${role.anime.mal_id}`}
                    className="block bg-gray-50 dark:bg-gray-800 p-3 rounded-xl hover:shadow-lg transition"
                  >
                    <Image
                      src={role.anime.images.jpg.image_url}
                      alt={role.anime.title}
                      width={150}
                      height={200}
                      className="rounded-md mb-2"
                    />
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-200 truncate">
                      {role.anime.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Sebagai: {role.character.name}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Staff Roles */}
          {person.anime && person.anime.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4 text-blue-600">Staf di Anime</h2>
              <ul className="space-y-3">
                {person.anime.map((job: any) => (
                  <li key={job.anime.mal_id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Link href={`/anime/${job.anime.mal_id}`} className="font-semibold text-gray-900 dark:text-white">
                      {job.anime.title}
                    </Link>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Posisi: {job.position}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error(error);
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-gray-500 text-2xl font-bold">Data tidak ditemukan (404)</h1>
      </div>
    );
  }
}
