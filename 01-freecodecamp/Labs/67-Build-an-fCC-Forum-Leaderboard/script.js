const forumLatest =
  "https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json";
const forumTopicUrl = "https://forum.freecodecamp.org/t/";
const forumCategoryUrl = "https://forum.freecodecamp.org/c/";
const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";

const allCategories = {
  299: { category: "Career Advice", className: "career" },
  409: { category: "Project Feedback", className: "feedback" },
  417: { category: "freeCodeCamp Support", className: "support" },
  421: { category: "JavaScript", className: "javascript" },
  423: { category: "HTML - CSS", className: "html-css" },
  424: { category: "Python", className: "python" },
  432: { category: "You Can Do This!", className: "motivation" },
  560: { category: "Back-End Development", className: "backend" },
};

function timeAgo(timestamp) {
  const now = Date.now();
  const past = new Date(timestamp).getTime();
  const diffInMs = now - past;

  const minutes = Math.floor(diffInMs / (1000 * 60));
  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function viewCount(numViesw) {
  if (numViesw >= 1000) {
    return `${Math.round(Math.floor(numViesw / 1000), 0)}k`;
  } else {
    return numViesw;
  }
}

function forumCategory(id) {
  let selectedCategory = {};
  if (Object.hasOwn(allCategories, id)) {
    selectedCategory.className = allCategories[id].className;
    selectedCategory.category = allCategories[id].category;
  } else {
    selectedCategory.className = "general";
    selectedCategory.category = "General";
  }

  return `<a class="category ${selectedCategory.className}" href="${forumCategoryUrl}${selectedCategory.className}/${id}">${selectedCategory.category}</a>`;
}

function avatars(posters, users) {
  return posters
    .map((poster) => {
      const user = users.find((user) => user.id === poster.user_id);
      if (user) {
        const avatar = user.avatar_template.replace("{size}", 30);
        const userAvatarUrl = avatar.startsWith("/")
          ? `${avatarUrl}${avatar}`
          : avatar;

        return `<img src="${userAvatarUrl}" alt="${user.name}" />`;
      }
    })
    .join("");
}

function showLatestPosts(data) {
  const { users, topic_list } = data;
  const { topics } = topic_list;

  const postsContainer = document.getElementById("posts-container");

  postsContainer.innerHTML = topics
    .map((item) => {
      const {
        id,
        title,
        views,
        posts_count,
        slug,
        posters,
        category_id,
        bumped_at,
      } = item;

      return `
        <tr>
          <td>
            <a class="post-title" target="_blank" href="${forumTopicUrl}${slug}/${id}">${title}</a>
            ${forumCategory(category_id)}
          </td>
          <td>
            <div class="avatar-container">
              ${avatars(posters, users)}
            </div>
          </td>
          <td>${posts_count - 1}</td>
          <td>${viewCount(views)}</td>
          <td>${timeAgo(bumped_at)}</td>
        </tr>
      `;
    })
    .join("");
}

const fetchData = async () => {
  try {
    const res = await fetch(forumLatest);
    const data = await res.json();
    showLatestPosts(data);
  } catch {
    console.error(`There was an error: ${err}`);
  }
};
